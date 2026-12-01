#!/usr/bin/env node
// 上游主题同步体检：列出「我们改过、上游也改过」的文件，这些才是合并时真正要看的冲突点。
// 用法：npm run theme:sync-report
import { execFileSync } from 'node:child_process';
import { closeSync, openSync, readFileSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const THEME_REF_CANDIDATES = ['theme/main', 'upstream/main'];
let seq = 0;

// 用临时文件接输出，避免管道 stdio（部分受限环境里 spawn + pipe 会 EPERM）。
const git = (args) => {
  const outPath = join(tmpdir(), 'theme-sync-' + process.pid + '-' + seq++ + '.log');
  const fd = openSync(outPath, 'w');
  try {
    execFileSync('git', args, { stdio: ['ignore', fd, 'ignore'] });
    return readFileSync(outPath, 'utf8').trim();
  } catch {
    return null;
  } finally {
    closeSync(fd);
    try { unlinkSync(outPath); } catch {}
  }
};

const upstreamRef = process.argv[2] ?? THEME_REF_CANDIDATES.find((candidate) =>
  git(['rev-parse', '--verify', '--quiet', candidate + '^{commit}'])
);
if (!upstreamRef) {
  console.error('[theme:sync-report] 找不到主题引用，已尝试：' + THEME_REF_CANDIDATES.join('、'));
  console.error('[theme:sync-report] 先 git fetch theme，或手动指定：npm run theme:sync-report -- theme/main');
  process.exit(1);
}
const upstreamCommit = git(['rev-parse', '--verify', '--quiet', upstreamRef + '^{commit}']);
if (!upstreamCommit) {
  console.error('[theme:sync-report] 找不到 ' + upstreamRef + '，先执行：git fetch theme');
  process.exit(1);
}

const base = git(['merge-base', 'HEAD', upstreamRef]);
if (!base) {
  console.error('[theme:sync-report] 计算 merge-base 失败。');
  process.exit(1);
}

const listFiles = (spec) => (git(['diff', '--name-only', spec]) ?? '').split('\n').map((line) => line.trim()).filter(Boolean);
const ours = listFiles(base + '..HEAD');
const theirs = listFiles(base + '..' + upstreamRef);
const oursSet = new Set(ours);
const both = theirs.filter((file) => oursSet.has(file)).sort();
const onlyTheirs = theirs.filter((file) => !oursSet.has(file)).sort();
const upstreamCommits = (git(['log', '--oneline', '--no-decorate', base + '..' + upstreamRef]) ?? '').split('\n').filter(Boolean);

const section = (title, lines) => {
  console.log('');
  console.log('== ' + title + ' (' + lines.length + ') ==');
  for (const line of lines) console.log('  ' + line);
};

console.log('[theme:sync-report] 合并基点 ' + base.slice(0, 8));
console.log('[theme:sync-report] 本地领先 ' + (git(['rev-list', '--count', base + '..HEAD']) ?? '?') + ' 个提交');
console.log('[theme:sync-report] 上游新增 ' + (git(['rev-list', '--count', base + '..' + upstreamRef]) ?? '?') + ' 个提交');

if (upstreamCommits.length > 0) {
  console.log('');
  console.log('== 上游新提交 ==');
  for (const line of upstreamCommits) console.log('  ' + line);
}

if (theirs.length === 0) {
  console.log('');
  console.log('[theme:sync-report] 上游没有新改动，暂时不用同步。');
  process.exit(0);
}

section('双方都改过：合并时要人工看', both);
section('只有上游改过：一般可直接采用', onlyTheirs);

console.log('');
console.log('[theme:sync-report] 建议：git switch -c theme-sync && git merge ' + upstreamRef);
