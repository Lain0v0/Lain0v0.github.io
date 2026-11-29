const pad = (value: number): string => String(value).padStart(2, '0');

/** 把自站点上线以来的时长格式化为「X天X小时X分」。 */
export const formatSiteRuntime = (startMs: number, nowMs: number): string => {
  if (Number.isNaN(startMs)) return '';

  const elapsed = Math.max(0, nowMs - startMs);
  const totalMinutes = Math.floor(elapsed / 60_000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  return `${days}天${pad(hours)}小时${pad(minutes)}分`;
};
