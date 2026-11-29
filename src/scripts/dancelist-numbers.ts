const MODE_KEY = 'orinnge.dancelist.mode';
type NumberMode = 'pypy' | 'wanna';

const isMode = (value: string | null | undefined): value is NumberMode =>
  value === 'pypy' || value === 'wanna';

const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-number-mode]')];
const numbers = [...document.querySelectorAll<HTMLElement>('.dance-card__number')];

const apply = (mode: NumberMode): void => {
  for (const element of numbers) {
    const value = (mode === 'pypy' ? element.dataset.pypy : element.dataset.wanna)?.trim();
    element.textContent = value || '—';
  }

  for (const button of buttons) {
    const active = button.dataset.numberMode === mode;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  }
};

let mode: NumberMode = 'pypy';
try {
  const stored = localStorage.getItem(MODE_KEY);
  if (isMode(stored)) mode = stored;
} catch {
  // 忽略禁用存储
}

if (buttons.length && numbers.length) {
  apply(mode);

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const next = button.dataset.numberMode;
      if (!isMode(next)) return;
      mode = next;
      try {
        localStorage.setItem(MODE_KEY, mode);
      } catch {
        // 忽略禁用存储
      }
      apply(mode);
    });
  }
}

export {};
