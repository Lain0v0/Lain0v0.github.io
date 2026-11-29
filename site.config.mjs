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

export const PAGE_SIZE_ARCHIVE = 12;
export const PAGE_SIZE_ESSAY = 12;
export const PAGE_SIZE_BITS = 20;

export { hasSiteUrl, siteUrl };
