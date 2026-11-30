import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { formatISODate } from '../utils/format';

/**
 * 数据文件「最后更新」日期（YYYY-MM-DD）。
 *
 * 优先取该文件最后一次 git 提交的日期，加完数据、提交、构建之后日期自动跟上，不用手动维护；
 * 没有 git（浅克隆、导出目录、未提交的本地改动）时退回文件修改时间；两者都取不到返回 null，调用方不显示。
 * 只给页面 frontmatter 用，构建时每个页面渲染一次。
 */
export function getDataUpdatedDate(file: string | URL): string | null {
  const filePath = file instanceof URL ? fileURLToPath(file) : resolve(process.cwd(), file);
  return readGitCommitDate(filePath) ?? readFileModifiedDate(filePath);
}

function readGitCommitDate(filePath: string): string | null {
  try {
    const output = execFileSync('git', ['log', '-1', '--format=%cs', '--', filePath], {
      cwd: dirname(filePath),
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      timeout: 5000,
      windowsHide: true
    }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(output) ? output : null;
  } catch {
    return null;
  }
}

function readFileModifiedDate(filePath: string): string | null {
  try {
    return formatISODate(statSync(filePath).mtime);
  } catch {
    return null;
  }
}
