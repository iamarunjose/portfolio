import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const siteSections = JSON.parse(
  fs.readFileSync(path.resolve('src/config/sections.json'), 'utf-8')
);

const expectedPages = [
  'index.html',
  'projects/index.html',
  'experience/index.html',
  'research/index.html',
  'writing/index.html',
  'writing/engineering-reliable-infrastructure/index.html',
  'writing/knowledge-graphs-for-code-intelligence/index.html',
  'writing/retrieval-augmented-generation/index.html',
  'writing/software-automation-and-developer-productivity/index.html',
  'media/index.html',
  'about/index.html',
  'contact/index.html',
  'cv/index.html',
  '404.html',
  'rss.xml',
  'sitemap-index.xml',
  'Arun_Jose_CV_Placeholder.txt',
  'google537e747bd917cf5b.html',
  'podcast-audio/01-main-intro-theme.wav',
  'podcast-audio/02-outro-credits-groove.wav',
  'podcast-audio/03-segment-transition-bumper.wav',
  'podcast-audio/04-quick-stinger-pop.wav',
  'podcast-audio/05-storytelling-bed-loop.wav',
  'podcast-audio/06-deep-tech-focus-bed.wav',
  'podcast-audio/07-eureka-aha-moment.wav',
  'podcast-audio/08-plot-twist-mistake-cue.wav',
  'podcast-audio/09-funny-awkward-memphis.wav',
  'podcast-audio/10-coffee-chat-interview-bed.wav',
  'podcast-audio/11-cold-open-hook-teaser.wav',
  'podcast-audio/12-episode-hype-outro-anthem.wav',
  'podcast-audio/13-synth-brass-chapter-slam.wav',
  'podcast-audio/14-fast-rewind-whoosh-cut.wav',
  'podcast-audio/15-driving-tech-narrative-bed.wav',
  'podcast-audio/16-brixo-robotics-lab-bed.wav',
  'podcast-audio/17-ai-agent-mission-bed.wav',
  'podcast-audio/18-career-win-level-up-fanfare.wav',
  'podcast-audio/19-breaking-news-alert-sting.wav',
  'podcast-audio/20-cliffhanger-suspense-riser.wav',
  'podcast-audio/21-inspiration-sunrise-anthem-bed.wav',
  'podcast-audio/22-motivation-unstoppable-drive-bed.wav',
  'podcast-audio/23-curiosity-mystery-discovery-bed.wav',
  'podcast-audio/24-wonder-curiosity-spark-cue.wav',
  'podcast-audio/25-honest-reflection-heart-bed.wav',
  'podcast-audio/26-motivation-bold-challenge-cue.wav',
  'podcast-audio/27-modern80s-inspiration-anthem.wav',
  'podcast-audio/28-modern80s-inspiration-bed-loop.wav',
  'podcast-audio/29-modern80s-motivation-anthem.wav',
  'podcast-audio/30-modern80s-motivation-bed-loop.wav',
  'podcast-audio/PRODUCTION_GUIDE.md'
];

let failures = 0;

function pass(msg) {
  console.log(`✓ PASS: ${msg}`);
}

function fail(msg) {
  console.error(`✗ FAIL: ${msg}`);
  failures++;
}

console.log('=== ARUN JOSE RETRO MEMPHIS PORTFOLIO — AUTOMATED QA SUITE ===\n');

// 1. Check all expected build artifacts exist
for (const relPath of expectedPages) {
  const fullPath = path.join(distDir, relPath);
  if (fs.existsSync(fullPath)) {
    pass(`Built artifact exists: dist/${relPath}`);
  } else {
    fail(`Missing built artifact: dist/${relPath}`);
  }
}

// 2. Check CSS design tokens in compiled stylesheet
const astroAssetsDir = path.join(distDir, '_astro');
if (fs.existsSync(astroAssetsDir)) {
  const cssFiles = fs.readdirSync(astroAssetsDir).filter((f) => f.endsWith('.css'));
  const combinedCss = cssFiles
    .map((f) => fs.readFileSync(path.join(astroAssetsDir, f), 'utf-8'))
    .join('\n')
    .toUpperCase();

  const requiredHexTokens = ['#FFF7E8', '#FFDE43', '#FF5793', '#38D8C4', '#377AF5', '#171717'];
  for (const hex of requiredHexTokens) {
    if (combinedCss.includes(hex)) {
      pass(`Design token verified in compiled CSS: ${hex}`);
    } else {
      fail(`Missing design token in compiled CSS: ${hex}`);
    }
  }
} else {
  fail('dist/_astro directory not found');
}

// 3. Verify Homepage structure, content, accessibility & SEO
const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

const requiredHomeSnippets = [
  'Arun Jose',
  'Building useful software, exploring intelligent systems, and connecting engineering with research.',
  'View My Work',
  'About Me',
  ...(siteSections.projects ? ['Infrastructure Monitoring &amp; Automation', 'Code Intelligence Lab'] : []),
  ...(siteSections.projects || siteSections.research ? ['Hybrid Semantic Framework for Export Control Compliance'] : []),
  'Siemens Energy',
  'Siemens Gamesa',
  'Siemens AG',
  'Technische Universität Chemnitz',
  ...(siteSections.media ? ['MTV-86 // YOUTUBE VIDEO DECK', 'FM.86 // PODCAST CASSETTE DECK', 'VIP STAGE PASS // CONFERENCE &amp; LECTURE LOG'] : []),
  'property="og:title"',
  'rel="canonical"',
  ...(siteSections.writing ? ['application/rss+xml'] : [])
];

for (const snippet of requiredHomeSnippets) {
  if (indexHtml.includes(snippet)) {
    pass(`Homepage contains required content/metadata: "${snippet.slice(0, 50)}"`);
  } else {
    fail(`Homepage missing required content/metadata: "${snippet}"`);
  }
}

// 4. Verify Accessibility Landmarks & Single H1 per HTML page
const htmlPages = expectedPages.filter(
  (p) => p.endsWith('.html') && !p.startsWith('google')
);
for (const page of htmlPages) {
  const html = fs.readFileSync(path.join(distDir, page), 'utf-8');
  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  if (h1Matches.length === 1) {
    pass(`Page dist/${page} has exactly 1 <h1> heading`);
  } else {
    fail(`Page dist/${page} has ${h1Matches.length} <h1> headings (expected 1)`);
  }

  if (html.includes('<main id="main-content"')) {
    pass(`Page dist/${page} includes accessible <main id="main-content"> landmark`);
  } else {
    fail(`Page dist/${page} missing <main id="main-content"> landmark`);
  }
}

// 5. Verify RSS XML has no <pubDate> for unpublished drafts
const rssXml = fs.readFileSync(path.join(distDir, 'rss.xml'), 'utf-8');
if (!rssXml.includes('<pubDate>')) {
  pass('RSS feed omits <pubDate> for unpublished draft articles');
} else {
  fail('RSS feed unexpectedly assigned <pubDate> to unpublished draft articles');
}

// 6. Verify Animations 1–7 & Reduced Motion Accessibility
const requiredAnimationMarkers = [
  { label: 'Animation 1 (Retro System Boot)', marker: 'data-boot-scramble' },
  { label: 'Animation 1 (Boot Initial Status)', marker: 'SYS.86 // INITIALIZING' },
  { label: 'Animation 1 (Boot Ready Status)', marker: 'SYS.86 // SYSTEM READY' },
  { label: 'Animation 2 (Interactive Memphis Shapes)', marker: 'data-memphis-shape' },
  { label: 'Animation 3 (Scroll-Driven Headline Highlights)', marker: 'data-heading-highlight' },
  ...(siteSections.projects ? [{ label: 'Animation 4 (Neo-Brutalist Project Cards)', marker: 'data-project-card' }] : []),
  { label: 'Animation 5 (Career Logbook Spine)', marker: 'data-logbook-spine' },
  { label: 'Animation 5 (Career Logbook Hinged Entries)', marker: 'data-logbook-entry' },
  ...(siteSections.research ? [{ label: 'Animation 6 (Interactive Knowledge Graph SVG)', marker: 'data-kg-widget' }] : []),
  { label: 'Animation 7 (Paper-Edge Section Transitions)', marker: 'data-paper-edge' }
];

for (const item of requiredAnimationMarkers) {
  if (indexHtml.includes(item.marker)) {
    pass(`Verified ${item.label}: "${item.marker}"`);
  } else {
    fail(`Missing ${item.label}: "${item.marker}"`);
  }
}

// 7. Verify FM.86 Podcast Soundboard on /media (all 30 tracks)
const mediaHtml = fs.readFileSync(path.join(distDir, 'media/index.html'), 'utf-8');
const audioFiles = expectedPages.filter((p) => p.startsWith('podcast-audio/') && p.endsWith('.wav'));
const mediaPadCount = (mediaHtml.match(/<article[^>]*data-sound-pad/g) || []).length;
const allAudioLinked = audioFiles.every((f) => mediaHtml.includes(`/${f}`));
if (
  mediaHtml.includes('id="podcast-soundboard"') &&
  mediaHtml.includes('ALL TRACKS (30)') &&
  mediaPadCount === 30 &&
  allAudioLinked
) {
  pass('Verified FM.86 Podcast Soundboard (ALL TRACKS (30), 30 pads, all 30 audio tracks) on dist/media/index.html');
} else {
  fail(
    `FM.86 Podcast Soundboard check failed on dist/media/index.html (pads=${mediaPadCount}, allAudioLinked=${allAudioLinked})`
  );
}

// 8. Verify Hidden Section Flags (zero links on visible pages, sitemap exclusion, noindex on hidden routes)
const hiddenKeys = Object.entries(siteSections)
  .filter(([, visible]) => !visible)
  .map(([key]) => key);
const visiblePages = [
  'index.html',
  'experience/index.html',
  'about/index.html',
  'contact/index.html',
  'cv/index.html',
  'brochure/index.html',
  '404.html'
];
for (const key of hiddenKeys) {
  const linkRe = new RegExp(`href=["'](?:/[^"'/]+)?/${key}(?:[/"#?']|$)`, 'i');
  for (const page of visiblePages) {
    const html = fs.readFileSync(path.join(distDir, page), 'utf-8');
    if (!linkRe.test(html)) {
      pass(`Hidden route /${key} is not linked from dist/${page}`);
    } else {
      fail(`Hidden route /${key} is still linked from dist/${page}`);
    }
  }
  const hiddenRoutePages =
    key === 'writing'
      ? [
          'writing/index.html',
          'writing/engineering-reliable-infrastructure/index.html',
          'writing/knowledge-graphs-for-code-intelligence/index.html',
          'writing/retrieval-augmented-generation/index.html',
          'writing/software-automation-and-developer-productivity/index.html'
        ]
      : [`${key}/index.html`];
  for (const hp of hiddenRoutePages) {
    const html = fs.readFileSync(path.join(distDir, hp), 'utf-8');
    if (html.includes('<meta name="robots" content="noindex, nofollow"')) {
      pass(`Hidden route dist/${hp} emits noindex, nofollow`);
    } else {
      fail(`Hidden route dist/${hp} missing noindex, nofollow`);
    }
  }
}
const sitemap0Path = path.join(distDir, 'sitemap-0.xml');
if (fs.existsSync(sitemap0Path)) {
  const sitemapXml = fs.readFileSync(sitemap0Path, 'utf-8');
  for (const key of hiddenKeys) {
    const locRe = new RegExp(`<loc>[^<]*/${key}(?:/|</loc>)`, 'i');
    if (!locRe.test(sitemapXml)) {
      pass(`Sitemap dist/sitemap-0.xml excludes hidden route /${key}`);
    } else {
      fail(`Sitemap dist/sitemap-0.xml unexpectedly includes hidden route /${key}`);
    }
  }
} else {
  fail('dist/sitemap-0.xml not found');
}

console.log('\n==============================================================');
if (failures > 0) {
  console.error(`Automated checks failed with ${failures} error(s).`);
  process.exit(1);
} else {
  console.log('ALL AUTOMATED DESIGN SYSTEM, ACCESSIBILITY & BUILD CHECKS PASSED!');
}

