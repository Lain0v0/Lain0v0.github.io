#!/usr/bin/env node
// 生成 theme-custom/upstream-diff.md：与上游主题的逐文件差异清单。
// 用法：npm run theme:custom-report [-- <remote>/<branch>]
import { execFileSync } from 'node:child_process';
import { closeSync, openSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const THEME_REF_CANDIDATES = ['theme/main', 'upstream/main'];

let seq = 0;
const git = (args) => {
  const outPath = join(tmpdir(), 'theme-custom-' + process.pid + '-' + seq++ + '.log');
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

const argRef = process.argv[2];
const ref = argRef ?? THEME_REF_CANDIDATES.find((candidate) => git(['rev-parse', '--verify', '--quiet', candidate + '^{commit}']));
if (!ref) {
  console.error('[theme:custom-report] 找不到主题引用，已尝试：' + THEME_REF_CANDIDATES.join('、'));
  console.error('[theme:custom-report] 先 git fetch theme，或手动指定：npm run theme:custom-report -- theme/main');
  process.exit(1);
}

const base = git(['merge-base', 'HEAD', ref]);
if (!base) {
  console.error('[theme:custom-report] 计算 merge-base 失败。');
  process.exit(1);
}

const names = (git(['diff', '--name-status', base + '..HEAD']) ?? '')
  .split('\n')
  .filter(Boolean)
  .map((line) => {
    const [status, ...rest] = line.split('\t');
    return { status: status.trim(), file: rest.join('\t').trim() };
  });

const numstat = new Map(
  (git(['diff', '--numstat', base + '..HEAD']) ?? '')
    .split('\n')
    .filter(Boolean)
    .map((line) => {
      const [added, deleted, ...rest] = line.split('\t');
      return [rest.join('\t').trim(), { added, deleted }];
    })
);

const isSourceFile = (file) =>
  /^src\/(components|layouts|lib|pages|plugins|scripts|styles|utils)\//.test(file) ||
  /^(astro\.config\.mjs|site\.config\.mjs|package\.json)$/.test(file);
const isContentFile = (file) =>
  /^src\/(content|data)\//.test(file) || /^public\//.test(file) || /^(tests|README|CHANGELOG)/.test(file);

const added = names.filter((entry) => entry.status === 'A');
const modified = names.filter((entry) => entry.status === 'M');
const deleted = names.filter((entry) => entry.status === 'D');
const sourceFiles = names.filter((entry) => isSourceFile(entry.file));
const contentFiles = names.filter((entry) => isContentFile(entry.file));

const AREAS = [
  ['页面', /^src\/pages\//],
  ['布局与组件', /^src\/layouts\/|^src\/components\//],
  ['后台与设置模型', /^src\/lib\/admin-console\/|^src\/lib\/theme-settings\.ts/],
  ['样式', /^src\/styles\//],
  ['脚本', /^src\/scripts\//],
  ['数据与配置', /^src\/data\/|^astro\.config\.mjs$|^site\.config\.mjs$|^package\.json$/],
  ['内容', /^src\/content\//],
  ['测试与文档', /^tests\/|^README|^CHANGELOG/],
  ['静态资源', /^public\//]
];

const areaOf = (file) => (AREAS.find(([, re]) => re.test(file)) ?? ['其他'])[0];

const formatStat = (file) => {
  const stat = numstat.get(file);
  if (!stat) return '';
  return ' (+' + stat.added + '/-' + stat.deleted + ')';
};

const section = (title, entries) => {
  if (entries.length === 0) return '';
  const rows = entries
    .slice()
    .sort((a, b) => a.file.localeCompare(b.file))
    .map((entry) => '| ' + entry.file + ' | ' + entry.status + formatStat(entry.file) + ' | ' + areaOf(entry.file) + ' |');
  return '### ' + title + '（' + entries.length + '）\n\n| 文件 | 状态 | 区域 |\n|---|---|---|\n' + rows.join('\n') + '\n';
};

const body = [
  '# 与上游主题的差异清单',
  '',
  '> 本文件由 `npm run theme:custom-report` 生成，**不要手改**。',
  '> 主题来源：`' + ref + '`，合并基点：`' + base.slice(0, 8) + '`，生成时间：' + new Date().toISOString().slice(0, 10) + '。',
  '',
  '## 总览',
  '',
  '| 口径 | 数量 |',
  '|---|---|',
  '| 全部改动文件 | ' + names.length + ' |',
  '| 其中源码 | ' + sourceFiles.length + ' |',
  '| 其中内容/资源/测试 | ' + contentFiles.length + ' |',
  '| 新增 | ' + added.length + ' |',
  '| 修改 | ' + modified.length + ' |',
  '| 删除 | ' + deleted.length + ' |',
  '',
  '功能与取舍说明见 [README.md](README.md) 的功能索引；本文件只回答「改了哪些文件」。',
  '',
  section('源码改动', sourceFiles),
  section('内容、资源与测试', contentFiles.filter((entry) => !isSourceFile(entry.file))),
  '## 按区域查看 diff',
  '',
  '```powershell',
  'git diff ' + ref + '...HEAD -- src/pages',
  'git diff ' + ref + '...HEAD -- src/styles',
  '```',
  ''
].join('\n');

const outPath = join(process.cwd(), 'theme-custom', 'upstream-diff.md');
writeFileSync(outPath, body, 'utf8');
console.log('[theme:custom-report] 参照 ' + ref + '，合并基点 ' + base.slice(0, 8));
console.log('[theme:custom-report] 改动 ' + names.length + ' 个文件（源码 ' + sourceFiles.length + '），已写入 theme-custom/upstream-diff.md');
