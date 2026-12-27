"""校验版本标签，按 React、Vue 的顺序发布 CI 已测试的包。"""
import argparse
import base64
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import tarfile
import time
from urllib.request import urlopen


ROOT = Path(__file__).resolve().parents[1]
PACKAGES = {'naive-icons': ROOT, 'naive-icons-vue': ROOT / 'vue'}
REGISTRY = 'https://registry.npmjs.org'


def version_tuple(version):
    if not re.fullmatch(r'(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)', version):
        raise ValueError(f'需要正式版本号 X.Y.Z，收到 {version!r}')
    return tuple(map(int, version.split('.')))


def check_manifest(manifest, name, version):
    if manifest['name'] != name or manifest['version'] != version:
        raise ValueError(f'预期 {name}@{version}，收到 {manifest["name"]}@{manifest["version"]}')


def check_ref(ref):
    match = re.fullmatch(r'refs/tags/v(.+)', ref)
    if not match:
        raise ValueError('请选择版本标签 vX.Y.Z，不能从分支发布')
    version = match[1]
    version_tuple(version)
    for name, folder in PACKAGES.items():
        check_manifest(json.loads((folder / 'package.json').read_text()), name, version)
        lock = json.loads((folder / 'package-lock.json').read_text())
        check_manifest(lock, name, version)
        check_manifest(lock['packages'][''], name, version)
    return version


def inspect_package(path, name, version):
    with tarfile.open(path, 'r:gz') as archive:
        manifest = json.load(archive.extractfile('package/package.json'))
        check_manifest(manifest, name, version)
        for entry in ('main', 'module', 'types'):
            archive.getmember('package/' + manifest[entry].removeprefix('./'))
        sources = {f'package/svg/{p.name}': p for p in (ROOT / 'svg').glob('*.svg')}
        packed = {p for p in archive.getnames() if p.startswith('package/svg/')}
        if not sources or packed != sources.keys():
            raise ValueError(f'{name} 的 SVG 清单与仓库不一致')
        for entry, source in sources.items():
            if archive.extractfile(entry).read() != source.read_bytes():
                raise ValueError(f'{name} 的 {entry} 与源码不一致')
    digest = hashlib.sha512(path.read_bytes()).digest()
    return 'sha512-' + base64.b64encode(digest).decode('ascii')


def registry_status(name, version, integrity):
    # 两个包都已存在。只有在成功读取版本列表后，才能判断某个版本尚未发布。
    with urlopen(f'{REGISTRY}/{name}', timeout=30) as response:
        package = json.load(response)
    latest = package['dist-tags']['latest']
    if version_tuple(latest) > version_tuple(version):
        raise ValueError(f'{name} 已有更新版本 {latest}，停止发布 v{version}')
    versions = package['versions']
    if version not in versions:
        return False, False
    if versions[version]['dist']['integrity'] != integrity:
        raise ValueError(f'{name}@{version} 已存在，内容与本次构建不同')
    return True, latest == version


def publish(folder, version):
    # 两份构建和两次远端检查都通过后才开始写入 npm。
    packages = {}
    for name in PACKAGES:
        path = folder / f'{name}-{version}.tgz'
        integrity = inspect_package(path, name, version)
        exists, _ = registry_status(name, version, integrity)
        packages[name] = (path, integrity, exists)

    for name, (path, _, exists) in packages.items():
        if exists:
            print(f'{name}@{version} 内容一致，跳过发布', flush=True)
            continue
        subprocess.run([
            'npm', 'publish', str(path), '--provenance', '--access', 'public',
            '--tag', 'latest', '--registry', REGISTRY, '--ignore-scripts',
        ], check=True)

    # npm 接受上传后，公开版本和 latest 可能还要几分钟才会更新。
    deadline = time.monotonic() + 20 * 60
    while True:
        pending = [name for name, (_, integrity, _) in packages.items()
                   if not registry_status(name, version, integrity)[1]]
        if not pending:
            print(f'两个包的 latest 均为 {version}，校验值一致')
            return
        if time.monotonic() >= deadline:
            raise TimeoutError(f'{pending} 还未同步，请核对 npm 后重跑原标签')
        print(f'等待 {pending} 同步 {version}', flush=True)
        time.sleep(30)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument('--check', action='store_true')
    mode.add_argument('--publish', type=Path, metavar='PACKAGE_DIR')
    args = parser.parse_args()
    release = check_ref(os.environ.get('GITHUB_REF', ''))
    if args.publish:
        publish(args.publish, release)
