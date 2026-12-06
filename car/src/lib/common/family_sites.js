// src/lib/common/family_sites.js — Shared tellmyname.app Family Network Registry & Sitemap Cross-Linker
// Reusable across car, occupation, myhome, food, photodiary

export const FAMILY_SITES = [
  {
    id: 'car',
    emoji: '🚗',
    domain: 'tellmyname.app/car',
    origin: 'https://tellmyname.app/car',
    sitemapUrl: 'https://tellmyname.app/car/sitemap.xml',
    i18nKey: 'familyCar',
    defaultLabel: '🚗 나에게 어울리는 자동차'
  },
  {
    id: 'job',
    emoji: '💼',
    domain: 'tellmyname.app/job',
    origin: 'https://tellmyname.app/job',
    sitemapUrl: 'https://tellmyname.app/job/sitemap.xml',
    i18nKey: 'familyJob',
    defaultLabel: '💼 나에게 어울리는 직업'
  },
  {
    id: 'myhome',
    emoji: '🏠',
    domain: 'tellmyname.app',
    origin: 'https://tellmyname.app',
    sitemapUrl: 'https://tellmyname.app/sitemap.xml',
    i18nKey: 'familyHome',
    defaultLabel: '🏠 나에게 어울리는 집'
  },
  {
    id: 'food',
    emoji: '🍔',
    domain: 'tellmyname.app/food',
    origin: 'https://tellmyname.app/food',
    sitemapUrl: 'https://tellmyname.app/food/sitemap.xml',
    i18nKey: 'familyFood',
    defaultLabel: '🍔 나에게 어울리는 음식'
  }
];

export function getFamilySitemapUrls() {
  return FAMILY_SITES.map(site => site.sitemapUrl);
}

export function getFamilyOrigins() {
  return FAMILY_SITES.map(site => site.origin);
}
