type Song = {
  id: number;
  name: string;
  group: string;
  category: string;
  genre: string;
  artist: string;
  dancer: string;
  duration: number;
  url: string;
};

const PAGE_SIZE = 50;
const LOVE_KEY = 'orinnge.pypy.loves';
const REMARK_KEY = 'orinnge.pypy.remarks';
const LEGACY_LOVE_KEY = 'loveMap';
const LEGACY_REMARK_KEY = 'remarkMap';

const CATEGORY_LABELS: Record<string, string> = {
  just_dance: 'Just Dance',
  just_dance_fan_made: 'Just Dance 同人',
  fit_dance: 'FitDance',
  marshall: 'Fitness Marshall',
  mylee: 'Mylee Dance',
  tml: 'TML Crew',
  golfy: 'Golfy',
  south_vibes: 'SouthVibes',
  jpop: 'J-POP',
  kpop: 'K-POP',
  other: '其他'
};

const categoryLabel = (value: string): string => CATEGORY_LABELS[value] ?? (value || '其他');
const songCategory = (song: Song): string => song.category || 'other';

const escapeHtml = (value: string): string =>
  value.replace(/[&<>"']/g, (char) => {
    switch (char) {
      case '&': return '&amp;';
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '"': return '&quot;';
      default: return '&#39;';
    }
  });

const youtubeId = (url: string): string => {
  const match = url.match(/(?:v=|youtu\.be\/|\/embed\/)([\w-]{11})/);
  return match?.[1] ?? '';
};

const formatDuration = (seconds: number): string => {
  if (!seconds || seconds <= 0) return '—';
  const total = Math.round(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
};

const readJson = <T,>(key: string): T | null => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
};

const writeJson = (key: string, value: unknown): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // 浏览器禁用存储时静默失败，页面仍可浏览。
  }
};

const loadLoves = (): Set<number> => {
  const stored = readJson<number[]>(LOVE_KEY);
  if (Array.isArray(stored)) {
    return new Set(stored.filter((value): value is number => typeof value === 'number'));
  }

  const legacy = readJson<Record<string, unknown>>(LEGACY_LOVE_KEY);
  const loves = new Set<number>();
  if (legacy) {
    for (const [key, value] of Object.entries(legacy)) {
      const loved = typeof value === 'boolean'
        ? value
        : Boolean((value as { loved?: unknown } | null)?.loved);
      if (loved) loves.add(Number(key));
    }
  }
  if (loves.size) writeJson(LOVE_KEY, [...loves]);
  return loves;
};

const loadRemarks = (): Record<string, string> => {
  const stored = readJson<Record<string, string>>(REMARK_KEY);
  if (stored && typeof stored === 'object') return { ...stored };

  const legacy = readJson<Record<string, unknown>>(LEGACY_REMARK_KEY);
  const remarks: Record<string, string> = {};
  if (legacy) {
    for (const [key, value] of Object.entries(legacy)) {
      if (typeof value === 'string') remarks[key] = value;
    }
  }
  if (Object.keys(remarks).length) writeJson(REMARK_KEY, remarks);
  return remarks;
};

const init = (root: HTMLElement): void => {
  const songsUrl = root.dataset.songsUrl ?? '';
  const searchInput = root.querySelector<HTMLInputElement>('[data-pypy-search]');
  const categorySelect = root.querySelector<HTMLSelectElement>('[data-pypy-category]');
  const lovedToggle = root.querySelector<HTMLButtonElement>('[data-pypy-loved-toggle]');
  const countEl = root.querySelector<HTMLElement>('[data-pypy-count]');
  const statusEl = root.querySelector<HTMLElement>('[data-pypy-status]');
  const bodyEl = root.querySelector<HTMLElement>('[data-pypy-body]');
  const prevBtn = root.querySelector<HTMLButtonElement>('[data-pypy-prev]');
  const nextBtn = root.querySelector<HTMLButtonElement>('[data-pypy-next]');
  const pageEl = root.querySelector<HTMLElement>('[data-pypy-page]');
  const exportBtn = root.querySelector<HTMLButtonElement>('[data-pypy-export]');
  const fileInput = root.querySelector<HTMLInputElement>('[data-pypy-file]');

  if (!songsUrl || !searchInput || !categorySelect || !lovedToggle || !countEl || !statusEl
    || !bodyEl || !prevBtn || !nextBtn || !pageEl || !exportBtn || !fileInput) {
    return;
  }

  const loves = loadLoves();
  const remarks = loadRemarks();
  const remarkTimers = new Map<string, number>();

  let songs: Song[] = [];
  let filtered: Song[] = [];
  let page = 1;
  let lovedOnly = false;

  const showStatus = (message: string): void => {
    statusEl.textContent = message;
    window.setTimeout(() => {
      if (statusEl.textContent === message) statusEl.textContent = '';
    }, 2600);
  };

  const buildCategories = (): void => {
    const counts = new Map<string, number>();
    for (const song of songs) {
      const category = songCategory(song);
      counts.set(category, (counts.get(category) ?? 0) + 1);
    }

    const options = [...counts.entries()]
      .sort((a, b) => categoryLabel(a[0]).localeCompare(categoryLabel(b[0]), 'zh-CN'))
      .map(([value, count]) => `<option value="${escapeHtml(value)}">${escapeHtml(categoryLabel(value))}（${count}）</option>`)
      .join('');

    categorySelect.innerHTML = `<option value="">全部分类</option>${options}`;
  };

  const rowHtml = (song: Song): string => {
    const category = songCategory(song);
    const loved = loves.has(song.id);
    const remark = remarks[String(song.id)] ?? '';
    const genre = song.genre ? `<span class="pypy-song__genre">${escapeHtml(song.genre)}</span>` : '';

    return `<tr>
  <td class="pypy-col-love">
    <button class="pypy-love${loved ? ' is-loved' : ''}" type="button" data-love-id="${song.id}" aria-pressed="${loved}" aria-label="${loved ? '取消收藏' : '收藏'}">♥</button>
  </td>
  <td class="pypy-id">#${song.id}</td>
  <td class="pypy-song">
    <span class="pypy-song__media">
      ${youtubeId(song.url) ? `<img class="pypy-thumb" src="https://i.ytimg.com/vi/${youtubeId(song.url)}/mqdefault.jpg" alt="" loading="lazy" decoding="async">` : '<span class="pypy-thumb pypy-thumb--empty" aria-hidden="true"></span>'}
      <span class="pypy-song__body">
        <span class="pypy-song__name">${escapeHtml(song.name)}</span>
        ${genre}
      </span>
    </span>
  </td>
  <td><span class="pypy-badge">${escapeHtml(categoryLabel(category))}</span></td>
  <td>${song.dancer ? escapeHtml(song.dancer) : '—'}</td>
  <td>${song.artist ? escapeHtml(song.artist) : '—'}</td>
  <td class="pypy-duration">${formatDuration(song.duration)}</td>
  <td>${song.url ? `<a class="pypy-link" href="${escapeHtml(song.url)}" target="_blank" rel="noopener noreferrer">YouTube</a>` : '—'}</td>
  <td class="pypy-remark" contenteditable="true" data-remark-id="${song.id}" data-placeholder="备注…">${escapeHtml(remark)}</td>
</tr>`;
  };

  const render = (): void => {
    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (page > totalPages) page = totalPages;
    if (page < 1) page = 1;

    const start = (page - 1) * PAGE_SIZE;
    const rows = filtered.slice(start, start + PAGE_SIZE);

    countEl.textContent = `共 ${filtered.length} 首${lovedOnly ? '（只看收藏）' : ''}`;
    pageEl.textContent = `第 ${page} / ${totalPages} 页`;
    prevBtn.disabled = page <= 1;
    nextBtn.disabled = page >= totalPages;

    if (!rows.length) {
      bodyEl.innerHTML = `<tr><td colspan="9" class="pypy-empty">${songs.length ? '没有匹配的曲目' : '正在加载曲库…'}</td></tr>`;
      return;
    }

    bodyEl.innerHTML = rows.map(rowHtml).join('');
  };

  const applyFilter = (resetPage = true): void => {
    if (resetPage) page = 1;

    const tokens = searchInput.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const category = categorySelect.value;

    filtered = songs.filter((song) => {
      if (lovedOnly && !loves.has(song.id)) return false;
      if (category && songCategory(song) !== category) return false;
      if (!tokens.length) return true;

      const haystack = [
        song.id,
        song.name,
        song.artist,
        song.dancer,
        song.group,
        song.genre,
        songCategory(song),
        categoryLabel(songCategory(song))
      ].join(' ').toLowerCase();

      return tokens.every((token) => haystack.includes(token));
    });

    render();
  };

  bodyEl.addEventListener('click', (event) => {
    const button = (event.target as Element | null)?.closest<HTMLButtonElement>('[data-love-id]');
    if (!button) return;

    const id = Number(button.dataset.loveId);
    if (!Number.isFinite(id)) return;

    if (loves.has(id)) {
      loves.delete(id);
    } else {
      loves.add(id);
    }
    writeJson(LOVE_KEY, [...loves]);

    if (lovedOnly) {
      applyFilter(false);
      return;
    }

    button.classList.toggle('is-loved', loves.has(id));
    button.setAttribute('aria-pressed', String(loves.has(id)));
    button.setAttribute('aria-label', loves.has(id) ? '取消收藏' : '收藏');
  });

  bodyEl.addEventListener('input', (event) => {
    const cell = (event.target as Element | null)?.closest<HTMLElement>('[data-remark-id]');
    const id = cell?.dataset.remarkId;
    if (!cell || !id) return;

    const value = cell.textContent ?? '';
    const previous = remarkTimers.get(id);
    if (previous) window.clearTimeout(previous);

    remarkTimers.set(id, window.setTimeout(() => {
      if (value.trim()) {
        remarks[id] = value.trim();
      } else {
        delete remarks[id];
      }
      writeJson(REMARK_KEY, remarks);
      remarkTimers.delete(id);
    }, 300));
  });

  let searchTimer: number | undefined;
  searchInput.addEventListener('input', () => {
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(() => applyFilter(), 120);
  });

  categorySelect.addEventListener('change', () => applyFilter());

  lovedToggle.addEventListener('click', () => {
    lovedOnly = !lovedOnly;
    lovedToggle.classList.toggle('is-active', lovedOnly);
    lovedToggle.setAttribute('aria-pressed', String(lovedOnly));
    applyFilter();
  });

  prevBtn.addEventListener('click', () => {
    if (page <= 1) return;
    page -= 1;
    render();
  });

  nextBtn.addEventListener('click', () => {
    page += 1;
    render();
  });

  exportBtn.addEventListener('click', () => {
    const payload = {
      loves: [...loves],
      remarks,
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const date = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `pypy-favorites-${date}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showStatus('已导出收藏与备注');
  });

  fileInput.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (!file) return;

    file.text().then((text) => {
      const payload = JSON.parse(text) as { loves?: unknown; remarks?: unknown };
      let imported = 0;

      if (Array.isArray(payload.loves)) {
        for (const value of payload.loves) {
          if (typeof value === 'number' && !loves.has(value)) {
            loves.add(value);
            imported += 1;
          }
        }
      }
      if (payload.remarks && typeof payload.remarks === 'object') {
        for (const [key, value] of Object.entries(payload.remarks)) {
          if (typeof value === 'string' && value.trim()) remarks[key] = value;
        }
      }

      writeJson(LOVE_KEY, [...loves]);
      writeJson(REMARK_KEY, remarks);
      applyFilter(false);
      showStatus(`导入完成，新增 ${imported} 条收藏`);
    }).catch(() => {
      showStatus('导入失败，请检查文件格式');
    }).finally(() => {
      fileInput.value = '';
    });
  });

  fetch(songsUrl, { headers: { accept: 'application/json' } })
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json() as Promise<Song[]>;
    })
    .then((data) => {
      songs = Array.isArray(data) ? data : [];
      buildCategories();
      applyFilter();
    })
    .catch(() => {
      countEl.textContent = '加载失败';
      bodyEl.innerHTML = '<tr><td colspan="9" class="pypy-empty">曲库加载失败，刷新页面重试。</td></tr>';
    });
};

const root = document.querySelector<HTMLElement>('[data-pypy-app]');
if (root) init(root);

export {};