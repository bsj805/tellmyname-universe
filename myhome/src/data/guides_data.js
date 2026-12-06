/**
 * TellMyName Editorial Studio — Unified Guides Registry & HTML Renderer
 */
import { GUIDES_PART_1 } from './guides_part1.js';
import { GUIDES_PART_2 } from './guides_part2.js';

export const EDITORIAL_GUIDES = [...GUIDES_PART_1, ...GUIDES_PART_2];

export function getGuideBySlug(slug) {
  return EDITORIAL_GUIDES.find(g => g.slug === slug) || null;
}

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const SHARED_GUIDE_STYLES = `
  <style>
    :root {
      --bg: #f8fafc;
      --surface: #ffffff;
      --border: #e2e8f0;
      --text: #0f172a;
      --muted: #475569;
      --accent: #2563eb;
      --accent-soft: #eff6ff;
    }
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: var(--bg);
      color: var(--text);
      font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      line-height: 1.75;
      overflow-x: hidden;
    }
    a { color: var(--accent); text-decoration: none; }
    a:hover { text-decoration: underline; }
    .site-header {
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      position: sticky;
      top: 0;
      z-index: 20;
    }
    .site-header-inner {
      max-width: 1040px;
      margin: 0 auto;
      padding: 14px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }
    .brand {
      font-weight: 800;
      font-size: 1.05rem;
      color: var(--text);
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .top-nav {
      display: flex;
      align-items: center;
      gap: 14px;
      flex-wrap: wrap;
      font-size: 0.92rem;
      font-weight: 600;
    }
    .top-nav a { color: var(--muted); }
    .top-nav a.active, .top-nav a:hover { color: var(--accent); text-decoration: none; }
    .lang-toggle {
      display: inline-flex;
      border: 1px solid var(--border);
      border-radius: 999px;
      overflow: hidden;
      font-size: 0.82rem;
    }
    .lang-toggle a {
      padding: 4px 10px;
      color: var(--muted);
      font-weight: 600;
    }
    .lang-toggle a.active {
      background: var(--accent);
      color: #fff;
      text-decoration: none;
    }
    .page-wrap {
      max-width: 960px;
      margin: 0 auto;
      padding: 32px 20px 64px;
    }
    .hero-banner {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 18px;
      padding: 32px 28px;
      margin-bottom: 28px;
    }
    .eyebrow {
      display: inline-block;
      background: var(--accent-soft);
      color: var(--accent);
      font-size: 0.8rem;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: 999px;
      margin-bottom: 12px;
    }
    h1 {
      margin: 0 0 12px;
      font-size: clamp(1.55rem, 3.2vw, 2.15rem);
      line-height: 1.3;
      letter-spacing: -0.02em;
    }
    .lead {
      margin: 0;
      color: var(--muted);
      font-size: 1.02rem;
    }
    .guide-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 20px;
    }
    .guide-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: transform 0.15s ease, box-shadow 0.15s ease;
    }
    .guide-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 24px rgba(15, 23, 42, 0.06);
    }
    .guide-card-img {
      width: 100%;
      height: 170px;
      object-fit: cover;
      background: #e2e8f0;
      display: block;
    }
    .guide-card-body {
      padding: 18px 20px 20px;
      display: flex;
      flex-direction: column;
      flex: 1;
    }
    .guide-meta {
      font-size: 0.8rem;
      color: var(--muted);
      margin-bottom: 8px;
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .guide-card h2 {
      margin: 0 0 8px;
      font-size: 1.08rem;
      line-height: 1.4;
      color: var(--text);
    }
    .guide-card p {
      margin: 0 0 14px;
      font-size: 0.92rem;
      color: var(--muted);
      flex: 1;
    }
    .read-more {
      font-size: 0.88rem;
      font-weight: 700;
      color: var(--accent);
    }
    .article-shell {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 18px;
      padding: 36px 32px;
    }
    .article-meta-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      font-size: 0.88rem;
      color: var(--muted);
      margin: 14px 0 22px;
      padding-bottom: 18px;
      border-bottom: 1px solid var(--border);
    }
    .article-hero-img {
      width: 100%;
      max-height: 380px;
      object-fit: cover;
      border-radius: 12px;
      margin: 0 0 26px;
      display: block;
      background: #e2e8f0;
    }
    .article-body h2 {
      margin: 30px 0 12px;
      font-size: 1.32rem;
      line-height: 1.35;
      color: var(--text);
    }
    .article-body h3 {
      margin: 22px 0 8px;
      font-size: 1.08rem;
    }
    .article-body p {
      margin: 0 0 16px;
      font-size: 1rem;
      color: #1e293b;
    }
    .article-body ul {
      margin: 0 0 18px;
      padding-left: 22px;
    }
    .article-body li {
      margin-bottom: 8px;
      color: #1e293b;
    }
    .guide-table-wrap {
      width: 100%;
      overflow-x: auto;
      margin: 18px 0 24px;
      border: 1px solid var(--border);
      border-radius: 12px;
    }
    .guide-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.9rem;
      min-width: 520px;
    }
    .guide-table th, .guide-table td {
      padding: 11px 14px;
      border-bottom: 1px solid var(--border);
      text-align: left;
      vertical-align: top;
    }
    .guide-table th {
      background: #f1f5f9;
      font-weight: 700;
      color: var(--text);
    }
    .guide-table tr:last-child td { border-bottom: none; }
    .guide-ref-box {
      margin-top: 28px;
      padding: 18px 20px;
      background: #f8fafc;
      border: 1px solid var(--border);
      border-radius: 12px;
      font-size: 0.9rem;
    }
    .guide-ref-box h3 { margin-top: 0; font-size: 0.98rem; }
    .related-section {
      margin-top: 36px;
    }
    .related-section h2 {
      font-size: 1.25rem;
      margin: 0 0 16px;
    }
    .site-footer {
      border-top: 1px solid var(--border);
      background: var(--surface);
      padding: 28px 20px;
      text-align: center;
      font-size: 0.88rem;
      color: var(--muted);
    }
    .site-footer-links {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 10px 16px;
      margin-bottom: 10px;
    }
    .site-footer-links a { color: var(--muted); font-weight: 500; }
    @media (max-width: 640px) {
      .article-shell { padding: 22px 18px; }
      .hero-banner { padding: 22px 18px; }
      .site-header-inner { padding: 12px 16px; }
      .top-nav { gap: 10px; font-size: 0.85rem; }
    }
  </style>
`;

function renderHeader(lang, activePath, currentUrlPath) {
  const isEn = lang === 'en';
  const q = isEn ? '?lang=en' : '';
  return `
  <header class="site-header">
    <div class="site-header-inner">
      <a class="brand" href="/${q}">🏠 TellMyName</a>
      <nav class="top-nav" aria-label="${isEn ? 'Primary navigation' : '주요 메뉴'}">
        <a href="/${q}" class="${activePath === '/' ? 'active' : ''}">${isEn ? 'MyHome' : '내 집 찾기'}</a>
        <a href="/guides${q}" class="${activePath === '/guides' ? 'active' : ''}">${isEn ? 'Editorial Guides' : '에디토리얼 가이드'}</a>
        <a href="/gallery${q}" class="${activePath === '/gallery' ? 'active' : ''}">${isEn ? 'Gallery' : '건축 갤러리'}</a>
        <a href="/food${q}">${isEn ? 'Food' : '오늘 뭐 먹지'}</a>
        <a href="/job${q}">${isEn ? 'Jobs' : '직업'}</a>
        <a href="/car${q}">${isEn ? 'Cars' : '자동차'}</a>
      </nav>
      <div class="lang-toggle" aria-label="${isEn ? 'Language switcher' : '언어 전환'}">
        <a href="${esc(currentUrlPath)}" class="${!isEn ? 'active' : ''}">KR</a>
        <a href="${esc(currentUrlPath)}?lang=en" class="${isEn ? 'active' : ''}">EN</a>
      </div>
    </div>
  </header>`;
}

function renderFooter(lang) {
  const isEn = lang === 'en';
  const q = isEn ? '?lang=en' : '';
  return `
  <footer class="site-footer">
    <div class="site-footer-links">
      <a href="/${q}">${isEn ? 'Home' : '홈'}</a>
      <a href="/guides${q}">${isEn ? 'Editorial Guides' : '에디토리얼 가이드'}</a>
      <a href="/gallery${q}">${isEn ? 'Gallery' : '건축 갤러리'}</a>
      <a href="/about.html${q}">${isEn ? 'About' : '소개'}</a>
      <a href="/privacy.html${q}">${isEn ? 'Privacy Policy' : '개인정보처리방침'}</a>
      <a href="/terms.html${q}">${isEn ? 'Terms of Service' : '이용약관'}</a>
      <a href="/contact.html${q}">${isEn ? 'Contact' : '문의'}</a>
    </div>
    <div>© 2026 TellMyName Editorial Studio. ${isEn ? 'All rights reserved.' : 'All rights reserved.'}</div>
  </footer>`;
}

export function renderGuidesIndexHtml(origin, lang = 'ko') {
  const isEn = lang === 'en';
  const q = isEn ? '?lang=en' : '';
  const canonical = isEn ? `${origin}/guides?lang=en` : `${origin}/guides`;
  const title = isEn
    ? 'Editorial Guides: Architecture, Culinary Culture, Careers & Mobility | TellMyName'
    : '에디토리얼 가이드: 건축·식문화·직업·모빌리티 심층 리포트 | TellMyName';
  const desc = isEn
    ? 'Original long-form guides exploring world architectural styles, extreme habitat engineering, Korean and global food culture, AI-era careers, and mobility history.'
    : '세계 건축 양식, 극한 주거 공학, 한국과 세계의 식문화, AI 시대 직업 변화, 모빌리티 공학사를 다루는 TellMyName 오리지널 장문 가이드 모음.';

  const cardsHtml = EDITORIAL_GUIDES.map(g => `
    <article class="guide-card">
      <a href="/guides/${esc(g.slug)}${q}" aria-label="${esc(isEn ? g.title.en : g.title.ko)}">
        <img class="guide-card-img" src="${esc(g.heroImage)}" alt="${esc(isEn ? g.title.en : g.title.ko)}" loading="lazy" />
      </a>
      <div class="guide-card-body">
        <div class="guide-meta">
          <span>${esc(isEn ? g.category.en : g.category.ko)}</span>
          <span>·</span>
          <span>${esc(isEn ? g.readTime.en : g.readTime.ko)}</span>
          <span>·</span>
          <time datetime="${esc(g.updatedAt)}">${esc(g.updatedAt)}</time>
        </div>
        <h2><a href="/guides/${esc(g.slug)}${q}">${esc(isEn ? g.title.en : g.title.ko)}</a></h2>
        <p>${esc(isEn ? g.summary.en : g.summary.ko)}</p>
        <a class="read-more" href="/guides/${esc(g.slug)}${q}">${isEn ? 'Read full guide →' : '전문 읽기 →'}</a>
      </div>
    </article>
  `).join('\n');

  return `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'ko'}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="${esc(canonical)}" />
  <link rel="alternate" hreflang="ko" href="${esc(origin)}/guides" />
  <link rel="alternate" hreflang="en" href="${esc(origin)}/guides?lang=en" />
  <link rel="alternate" hreflang="x-default" href="${esc(origin)}/guides" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8793936135959956" crossorigin="anonymous"></script>
  <link rel="stylesheet" as="style" crossorigin href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" />
  ${SHARED_GUIDE_STYLES}
</head>
<body>
  ${renderHeader(lang, '/guides', '/guides')}
  <main class="page-wrap">
    <section class="hero-banner">
      <span class="eyebrow">${isEn ? 'TELLMYNAME EDITORIAL STUDIO' : 'TELLMYNAME 에디토리얼 매거진'}</span>
      <h1>${isEn ? 'Original Guides on Architecture, Food Culture, Careers & Mobility' : '건축·식문화·직업·모빌리티 심층 에디토리얼 가이드'}</h1>
      <p class="lead">${esc(desc)}</p>
    </section>
    <section class="guide-grid" aria-label="${isEn ? 'Editorial articles' : '에디토리얼 아티클 목록'}">
      ${cardsHtml}
    </section>
  </main>
  ${renderFooter(lang)}
</body>
</html>`;
}

export function renderGuideDetailHtml(guide, origin, lang = 'ko') {
  const isEn = lang === 'en';
  const q = isEn ? '?lang=en' : '';
  const path = `/guides/${guide.slug}`;
  const canonical = isEn ? `${origin}${path}?lang=en` : `${origin}${path}`;
  const titleText = isEn ? guide.title.en : guide.title.ko;
  const summaryText = isEn ? guide.summary.en : guide.summary.ko;
  const bodyHtml = isEn ? guide.enHtml : guide.koHtml;

  const related = EDITORIAL_GUIDES.filter(g => g.slug !== guide.slug).slice(0, 3);
  const relatedHtml = related.map(g => `
    <article class="guide-card">
      <div class="guide-card-body">
        <div class="guide-meta">
          <span>${esc(isEn ? g.category.en : g.category.ko)}</span>
          <span>·</span>
          <span>${esc(isEn ? g.readTime.en : g.readTime.ko)}</span>
        </div>
        <h2><a href="/guides/${esc(g.slug)}${q}">${esc(isEn ? g.title.en : g.title.ko)}</a></h2>
        <p>${esc(isEn ? g.summary.en : g.summary.ko)}</p>
        <a class="read-more" href="/guides/${esc(g.slug)}${q}">${isEn ? 'Read guide →' : '읽기 →'}</a>
      </div>
    </article>
  `).join('\n');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    'headline': titleText,
    'description': summaryText,
    'image': `${origin}${guide.heroImage}`,
    'datePublished': guide.publishedAt,
    'dateModified': guide.updatedAt,
    'inLanguage': isEn ? 'en-US' : 'ko-KR',
    'author': {
      '@type': 'Organization',
      'name': isEn ? guide.author.en : guide.author.ko
    },
    'publisher': {
      '@type': 'Organization',
      'name': 'TellMyName Editorial Studio',
      'url': origin
    },
    'mainEntityOfPage': canonical
  };

  return `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'ko'}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(titleText)} | TellMyName</title>
  <meta name="description" content="${esc(summaryText)}" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="${esc(canonical)}" />
  <link rel="alternate" hreflang="ko" href="${esc(origin)}${esc(path)}" />
  <link rel="alternate" hreflang="en" href="${esc(origin)}${esc(path)}?lang=en" />
  <link rel="alternate" hreflang="x-default" href="${esc(origin)}${esc(path)}" />
  <meta property="og:type" content="article" />
  <meta property="og:title" content="${esc(titleText)}" />
  <meta property="og:description" content="${esc(summaryText)}" />
  <meta property="og:image" content="${esc(origin)}${esc(guide.heroImage)}" />
  <meta property="og:url" content="${esc(canonical)}" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8793936135959956" crossorigin="anonymous"></script>
  <link rel="stylesheet" as="style" crossorigin href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" />
  ${SHARED_GUIDE_STYLES}
</head>
<body>
  ${renderHeader(lang, '/guides', path)}
  <main class="page-wrap">
    <article class="article-shell">
      <span class="eyebrow">${esc(isEn ? guide.category.en : guide.category.ko)}</span>
      <h1>${esc(titleText)}</h1>
      <p class="lead">${esc(summaryText)}</p>
      <div class="article-meta-bar">
        <span>✍️ ${esc(isEn ? guide.author.en : guide.author.ko)}</span>
        <span>📅 ${esc(guide.updatedAt)}</span>
        <span>⏱️ ${esc(isEn ? guide.readTime.en : guide.readTime.ko)}</span>
      </div>
      <img class="article-hero-img" src="${esc(guide.heroImage)}" alt="${esc(titleText)}" />
      <div class="article-body">
        ${bodyHtml}
      </div>
    </article>

    <section class="related-section" aria-label="${isEn ? 'Related guides' : '관련 가이드'}">
      <h2>${isEn ? 'Continue Reading' : '함께 읽어볼 가이드'}</h2>
      <div class="guide-grid">
        ${relatedHtml}
      </div>
    </section>
  </main>
  ${renderFooter(lang)}
</body>
</html>`;
}

export function renderGalleryHtml(curatedHouses, origin, lang = 'ko') {
  const isEn = lang === 'en';
  const q = isEn ? '?lang=en' : '';
  const canonical = isEn ? `${origin}/gallery?lang=en` : `${origin}/gallery`;
  const title = isEn
    ? 'Curated Architecture & Landmark Showcase Gallery | TellMyName'
    : '큐레이션 건축물 · 랜드마크 갤러리 | TellMyName';
  const desc = isEn
    ? 'Browse curated real-world architectural landmarks and visionary residential concepts from the TellMyName MyHome collection.'
    : 'TellMyName MyHome 컬렉션에서 엄선한 실존 명건축물과 미래형 주거 공간 아카이브를 한눈에 살펴보세요.';

  const cardsHtml = curatedHouses.map(h => {
    const padded = String(h.level).padStart(5, '0');
    return `
      <article class="guide-card">
        <a href="/level/${h.level}${q}">
          <img class="guide-card-img" src="/r2/houses/${padded}.webp" alt="${esc(h.title)}" loading="lazy" />
        </a>
        <div class="guide-card-body">
          <div class="guide-meta">
            <span>Lv.${h.level}</span>
            <span>·</span>
            <span>${esc(h.realityLabel)}</span>
            <span>·</span>
            <span>${esc(h.builtYear)}</span>
          </div>
          <h2><a href="/level/${h.level}${q}">${esc(h.title)}</a></h2>
          <p>${esc(h.specialFeature)}</p>
          <a class="read-more" href="/level/${h.level}${q}">${isEn ? 'Inspect details →' : '상세 스펙 보기 →'}</a>
        </div>
      </article>
    `;
  }).join('\n');

  return `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'ko'}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="${esc(canonical)}" />
  <link rel="alternate" hreflang="ko" href="${esc(origin)}/gallery" />
  <link rel="alternate" hreflang="en" href="${esc(origin)}/gallery?lang=en" />
  <link rel="alternate" hreflang="x-default" href="${esc(origin)}/gallery" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8793936135959956" crossorigin="anonymous"></script>
  <link rel="stylesheet" as="style" crossorigin href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" />
  ${SHARED_GUIDE_STYLES}
</head>
<body>
  ${renderHeader(lang, '/gallery', '/gallery')}
  <main class="page-wrap">
    <section class="hero-banner">
      <span class="eyebrow">${isEn ? 'CURATED ARCHITECTURE ARCHIVE' : '엄선된 건축 아카이브'}</span>
      <h1>${isEn ? 'Curated Architecture & Visionary Living Gallery' : '엄선된 세계 건축물 · 미래 주거 갤러리'}</h1>
      <p class="lead">${esc(desc)}</p>
    </section>
    <section class="guide-grid">
      ${cardsHtml}
    </section>
  </main>
  ${renderFooter(lang)}
</body>
</html>`;
}
