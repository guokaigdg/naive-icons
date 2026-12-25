"""Run from repo root with python3 -m unittest discover -s tests -p 'test_design_feedback.py'."""
import copy
import json
from pathlib import Path
import shutil
import sys
import tempfile
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / 'skills/naive-icons'
sys.path.insert(0, str(SKILL / 'scripts'))
import design_feedback as feedback
import design_report as report


def svg(name):
    return (ROOT / 'svg' / (name + '.svg')).read_text(encoding='utf-8')


def decision(choice, turn=1, note='', tags=None, repeat=None):
    return dict(round=turn, feedback=dict(choice=choice, note=note, tags=tags or [], repeat=repeat))


def submit(history, decisions, batch='trial'):
    b = feedback.get_batch(history, batch)
    return feedback.apply_feedback(history, dict(schema=1, batch=batch,
                                   revision=b.get('revision', 1), decisions=decisions))


class FeedbackTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.folder = Path(temp.name)
        self.meta = feedback.catalog()
        self.history = dict(schema=1, revision=1, rules=[], batches=[])
        for name, source in [('A/check', 'check-circle'), ('B/check', 'check-square'),
                             ('C/check', 'mail-check'), ('A/fruit-test', 'pear'), ('B/fruit-test', 'apple')]:
            path = self.folder / (name + '.svg')
            path.parent.mkdir(exist_ok=True)
            path.write_text(svg(source))
        info = {'fruit-test': dict(zh='水果试稿', category='食物饮品', focus='外形',
                                   contrast={'axis': '形状', 'values': {'A': '长', 'B': '圆'}})}
        (self.folder / 'info.json').write_text(json.dumps(info))
        feedback.prepare(self.history, self.meta, 'trial', self.folder, None)
        self.history['revision'] += 1
        self.items = self.history['batches'][0]['items']
        feedback.validate(self.history, {v[1] for v in self.meta.values()})

    def test_ten_variants(self):
        for label, source in zip('DEFGHIJ', ('bell', 'home', 'apple', 'dog', 'key', 'fish', 'leaf')):
            path = self.folder / label / 'check.svg'
            path.parent.mkdir()
            path.write_text(svg(source))
        h = dict(schema=1, revision=1, rules=[], batches=[])
        feedback.prepare(h, self.meta, 'trial', self.folder, None)
        h['revision'] += 1
        cats = {v[1] for v in self.meta.values()}
        feedback.validate(h, cats)
        chosen = submit(h, {'check': decision('J')})
        item = chosen['batches'][0]['items'][0]
        self.assertEqual(report.winner(item), svg('leaf'))
        self.assertEqual(report.metrics([item])['adopted'], 1)
        self.assertEqual(report.metrics([item])['first'], '100.0%（1/1）')
        with self.assertRaises(ValueError):
            submit(h, {'check': decision('K')})
        del item['rounds'][0]['options']['G']
        with self.assertRaises(ValueError):
            feedback.validate(chosen, cats)
        (self.folder / 'K').mkdir()
        (self.folder / 'K/check.svg').write_text(svg('flower'))
        with self.assertRaises(ValueError):
            feedback.prepare(h, self.meta, 'another', self.folder, None)

    def test_counts_only_reviewed_items_and_answers(self):
        self.assertEqual(report.metrics(self.items)['first'], '—')
        h = submit(self.history, {'check': decision('old', repeat=False, tags=['结构真实'])})
        items = h['batches'][0]['items']
        self.assertEqual(report.winner(items[0]), svg('check'))
        m = report.metrics(items)
        self.assertEqual((m['kept'], m['pending'], m['repeat']), (1, 1, '0.0%（0/1）'))
        self.assertEqual(report.preferences(report.evidence(h)[0])[0]['ids'], ['check'])
        self.assertEqual(report.comparison(report.evidence(h)[0])[0].count(1), 1)

    def test_pending_from_two_batches(self):
        history = copy.deepcopy(self.history)
        other = history['batches'][0]['items'].pop()
        history['batches'].append(dict(id='fruit', title='水果', revision=2, items=[other]))
        parts = [dict(schema=1, revision=2, batch='trial', decisions={'check': decision('A')}),
                 dict(schema=1, revision=2, batch='fruit', decisions={'fruit-test': decision('B')})]
        payload = dict(schema=2, batches=parts)
        original = copy.deepcopy(history)
        updated = feedback.apply_feedback(history, payload)
        self.assertEqual(updated['revision'], 3)
        self.assertEqual([b['revision'] for b in updated['batches']], [3, 3])
        self.assertEqual([report.choice(b['items'][0]) for b in updated['batches']], ['A', 'B'])
        for bad in [parts[0], dict(parts[1], revision=1),
                    dict(parts[1], decisions={'fruit-test': decision('J')})]:
            with self.assertRaises(ValueError):
                feedback.apply_feedback(history, dict(schema=2, batches=[parts[0], bad]))
        self.assertEqual(history, original)

    def test_invalid_import_is_atomic(self):
        original = copy.deepcopy(self.history)
        for bad in [decision('old'), decision('C'), decision('A', turn=2),
                    decision('A', tags=['invalid']), decision('A', repeat='false'),
                    decision('redo', tags=['更简洁']), decision('A', note='x'*501)]:
            with self.assertRaises(ValueError):
                submit(self.history, {'check': decision('A'), 'fruit-test': bad})
        with self.assertRaises(ValueError):
            submit(self.history, {'unknown': decision('A')})
        self.assertEqual(original, self.history)

    def test_changed_mind_preserves_old_vote_without_double_counting(self):
        a = submit(self.history, {'check': decision('C', tags=['更简洁'])})
        b = submit(a, {'check': decision('B', tags=['结构真实'])})
        item = b['batches'][0]['items'][0]
        self.assertEqual(item['rounds'][0]['superseded'][0]['choice'], 'C')
        self.assertEqual(report.winner(item), svg('check-square'))
        self.assertEqual(report.metrics([item])['extra'], '0.00')
        self.assertEqual([p['tag'] for p in report.preferences(report.evidence(b)[0])], ['结构真实'])
        with self.assertRaises(ValueError):
            feedback.apply_feedback(b, dict(schema=1, revision=2, batch='trial',
                                           decisions={'check': decision('old')}))

    def test_redo_then_accept(self):
        h = submit(self.history, {'fruit-test': decision('redo', note='保留果柄', repeat=True)})
        self.assertFalse(report.evidence(h)[0])
        self.assertEqual(report.metrics(h['batches'][0]['items'])['redo'], 1)
        another = self.folder / 'next'
        (another / 'A').mkdir(parents=True)
        (another / 'A/fruit-test.svg').write_text(svg('peach'))
        feedback.prepare(h, self.meta, 'trial', another, None)
        h['revision'] += 1
        h = submit(h, {'fruit-test': decision('A', turn=2, repeat=False)})
        feedback.validate(h, {'操作', '食物饮品'})
        m = report.metrics(h['batches'][0]['items'])
        self.assertEqual((m['first'], m['rate'], m['extra'], m['repeat']),
                         ('0.0%（0/1）', '100.0%（1/1）', '1.00', '50.0%（1/2）'))
        self.assertEqual(report.evidence(h)[1]['食物饮品'][0]['note'], '保留果柄')
        with self.assertRaises(ValueError):
            feedback.prepare(h, self.meta, 'trial', another, None)

    def test_inference_requires_independent_comparisons(self):
        h = submit(self.history, {'fruit-test': decision('B')})
        accepted = report.evidence(h)[0]
        self.assertIn('继续对照', report.contrasts(accepted)[0])
        trial, item = accepted['fruit-test']
        accepted['sample'] = (trial, dict(item, id='sample'))
        self.assertIn('继续对照', report.contrasts(accepted)[0])
        accepted['sample'] = ('next', dict(item, id='sample'))
        self.assertIn('先试圆', report.contrasts(accepted)[0])
        self.assertEqual(report.preferences(accepted), [])

    def test_active_rules_are_scoped(self):
        rules = [dict(scope=s, key='轮廓', text=t) for s, t in [('全库', 'a'), ('动物', 'b'), ('全库', 'c')]]
        self.assertEqual([r['text'] for r in report.active_rules({'rules': rules})], ['c', 'b'])

    def test_original_palette_and_chrome_exception(self):
        feedback.check_svg(svg('google-chrome'), 'google-chrome')
        with self.assertRaisesRegex(ValueError, '10 色'):
            feedback.check_svg(svg('google-chrome'), 'other')
        for attr in ('fill', 'stroke'):
            template = feedback.HEADER + '\n<circle cx="24" cy="24" r="8" ' + attr + '="{}"/>\n</svg>'
            feedback.check_svg(template.format('#ffffff'), 'sample')
            with self.assertRaisesRegex(ValueError, '10 色'):
                feedback.check_svg(template.format('#77C2E7'), 'sample')

    def test_unsafe_and_duplicate_candidates_rejected(self):
        for bad in [svg('check'), svg('check').replace('<circle ', '<circle onload="foo" '),
                    svg('check').replace('</svg>', '<script/>\n</svg>')]:
            self.items[0]['rounds'][0]['options']['A'] = bad
            with self.assertRaises(ValueError):
                feedback.validate(self.history, {'操作', '食物饮品'})

    def test_generated_page_and_checks_in_isolated_repo(self):
        root = self.folder / 'repo'
        ref = root / 'skills/naive-icons/reference'
        page = root / 'docs/design-review.html'
        page.parent.mkdir(parents=True)
        ref.mkdir(parents=True)
        (ref.parent / 'scripts').mkdir()
        for filename in ('catalog.md', 'style-anchors.md'):
            shutil.copy(SKILL / 'reference' / filename, ref)
        shutil.copy(SKILL / 'scripts/icons.json', ref.parent / 'scripts')
        (root / 'assets').mkdir()
        shutil.copy(ROOT / 'assets/logo.svg', root / 'assets')
        (root / 'svg').mkdir()
        source = root / 'svg/check.svg'
        source.write_text(svg('check'))
        history = ref / 'design-history.json'
        history.write_text(feedback.dumps(self.history))
        malicious = '</script><script>alert(1)</script>'
        with patch.multiple(feedback, ROOT=root, REF=ref, PAGE=page, HISTORY=history):
            h = submit(self.history, {'check': decision('old', note=malicious)})
            feedback.persist(h, 2)
            self.assertNotIn(malicious, page.read_text())
            feedback.check(h)
            source.write_text(svg('check-circle'))
            with self.assertRaisesRegex(ValueError, 'check'):
                feedback.check(h)
            source.write_text(svg('check'))
            with self.assertRaises(ValueError):
                feedback.persist(h, 2)
            with self.assertRaisesRegex(ValueError, '缺少定稿'):
                with patch.object(feedback.subprocess, 'check_output', return_value='svg/leaf.svg\n'):
                    feedback.check(h, '1234567')
            page.write_text('stale')
            with self.assertRaisesRegex(ValueError, '过期'):
                feedback.check(h)
            b = submit(h, {'fruit-test': decision('B')})
            feedback.persist(b, h['revision'])
            with self.assertRaisesRegex(ValueError, 'fruit-test'):
                feedback.check(b)
