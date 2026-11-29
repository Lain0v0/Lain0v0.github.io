import { formatSiteRuntime } from '../utils/site-runtime';

const SELECTOR = '[data-site-runtime]';
const UPDATE_INTERVAL_MS = 60_000;

const initSiteRuntime = (): void => {
  document.querySelectorAll<HTMLElement>(SELECTOR).forEach((element) => {
    const startMs = Date.parse(element.dataset.start ?? '');
    if (Number.isNaN(startMs)) return;

    const update = (): void => {
      element.textContent = formatSiteRuntime(startMs, Date.now());
    };

    update();
    window.setInterval(update, UPDATE_INTERVAL_MS);
  });
};

initSiteRuntime();
