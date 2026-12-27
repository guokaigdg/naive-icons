"""离线检查发布条件和中途失败后的重试，不向 npm 写入数据。"""
import io
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

from scripts import publish_npm as release


class PublishTests(unittest.TestCase):
    def test_only_matching_release_tags(self):
        version = json.loads((release.ROOT / 'package.json').read_text())['version']
        self.assertEqual(release.check_ref('refs/tags/v' + version), version)
        for ref in ('refs/heads/main', 'refs/heads/v' + version, 'refs/tags/v0.0.0',
                    'refs/tags/v1.2.3-beta', 'refs/tags/vlatest'):
            with self.subTest(ref=ref), self.assertRaises(ValueError):
                release.check_ref(ref)

    def test_mismatched_vue_lockfile(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            folders = {'naive-icons': root, 'naive-icons-vue': root / 'vue'}
            (root / 'vue').mkdir()
            for name, folder in folders.items():
                pkg = dict(name=name, version='2.0.0')
                (folder / 'package.json').write_text(json.dumps(pkg))
                lock = dict(pkg, packages={'': pkg})
                if name == 'naive-icons-vue':
                    lock['packages']['']['version'] = '1.0.0'
                (folder / 'package-lock.json').write_text(json.dumps(lock))
            with patch.object(release, 'PACKAGES', folders), self.assertRaises(ValueError):
                release.check_ref('refs/tags/v2.0.0')

    def setUp(self):
        self.command = self.enter_mock('subprocess.run')
        self.fetch = self.enter_mock('urlopen')
        self.sleep = self.enter_mock('time.sleep')
        self.enter_mock('inspect_package').return_value = 'sha512-tested'

    def enter_mock(self, name):
        mock = patch('scripts.publish_npm.' + name)
        self.addCleanup(mock.stop)
        return mock.start()

    @staticmethod
    def metadata(latest='1.0.0', published=False, digest='sha512-tested'):
        versions = {'2.0.0': {'dist': {'integrity': digest}}} if published else {}
        return io.BytesIO(json.dumps({'versions': versions, 'dist-tags': {'latest': latest}}).encode())

    def test_publish_react_then_vue_and_wait_for_latest(self):
        def ready():
            return self.metadata('2.0.0', True)

        self.fetch.side_effect = [
            self.metadata(), self.metadata(),
            self.metadata(published=True), ready(),
            ready(), ready(),
        ]
        release.publish(Path('packages'), '2.0.0')
        commands = [call.args[0] for call in self.command.call_args_list]
        self.assertEqual([cmd[2] for cmd in commands],
                         ['packages/naive-icons-2.0.0.tgz', 'packages/naive-icons-vue-2.0.0.tgz'])
        for cmd in commands:
            self.assertEqual(cmd[:2], ['npm', 'publish'])
            self.assertIn('--provenance', cmd)
            self.assertIn('--ignore-scripts', cmd)
        self.sleep.assert_called_once()

    def test_retry_skips_identical_packages(self):
        for both_done in (False, True):
            with self.subTest(both_done=both_done):
                self.command.reset_mock()
                self.fetch.side_effect = [
                    self.metadata('2.0.0', True), self.metadata(published=both_done),
                    self.metadata('2.0.0', True), self.metadata('2.0.0', True),
                ]
                release.publish(Path('packages'), '2.0.0')
                if both_done:
                    self.command.assert_not_called()
                else:
                    self.assertEqual(self.command.call_args.args[0][2], 'packages/naive-icons-vue-2.0.0.tgz')
                    self.assertEqual(self.command.call_count, 1)

    def test_check_both_before_publishing(self):
        for failure in (self.metadata('2.0.0', True, 'other'), self.metadata('10.0.0'), OSError()):
            self.fetch.side_effect = [self.metadata(), failure]
            with self.assertRaises((ValueError, OSError)):
                release.publish(Path('packages'), '2.0.0')
            self.command.assert_not_called()

    def test_react_failure_stops_vue(self):
        self.fetch.side_effect = [self.metadata(), self.metadata()]
        self.command.side_effect = OSError('upload failed')
        with self.assertRaises(OSError):
            release.publish(Path('packages'), '2.0.0')
        self.command.assert_called_once()
        self.assertEqual(self.command.call_args.args[0][2], 'packages/naive-icons-2.0.0.tgz')

    def test_timeout_does_not_republish(self):
        self.fetch.side_effect = lambda *args, **kwargs: self.metadata()
        with patch.object(release.time, 'monotonic', side_effect=[0, 1300]), self.assertRaises(TimeoutError):
            release.publish(Path('packages'), '2.0.0')
        self.assertEqual(self.command.call_count, 2)
