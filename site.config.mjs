const rawSiteUrl = (process.env.SITE_URL ?? '').trim();
const siteUrl = rawSiteUrl ? rawSiteUrl.replace(/\/+$/, '') : 'https://orinnge.com';
const hasSiteUrl = true;

export const site = {
  url: siteUrl,
  title: '琳琳小屋',
  brandTitle: '琳琳小屋',
  author: '橙琳Rinn',
  authorAvatar: 'author/avatar.webp',
  description: '记录和分享折腾、游戏、绘画的过程'
};

// 站点上线时间（页脚「运行时间」从这里起算）
export const siteStartedAt = '2024-11-01T18:00:00+08:00';

export const PAGE_SIZE_ARCHIVE = 12;
export const PAGE_SIZE_ESSAY = 12;
export const PAGE_SIZE_BITS = 20;

export { hasSiteUrl, siteUrl };
