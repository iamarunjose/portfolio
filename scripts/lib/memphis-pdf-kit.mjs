import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

export const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
export const ARTIFACT_DIR = 'C:/Users/Arun Jose/.gemini/antigravity/brain/2c634e79-e4f6-41bf-9d1b-dec23fd803ae';

export const SHARED_GOOGLE_FONTS_LINK = `
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet" />
`;

export const SHARED_CSS = `
  @page {
    size: 1080px 1350px;
    margin: 0;
  }
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  :root {
    --bg: #FFF7E8;
    --paper: #FFFDF9;
    --yellow: #FFDE43;
    --pink: #FF5793;
    --teal: #38D8C4;
    --blue: #377AF5;
    --ink: #171717;
    --font-display: 'Archivo Black', 'Arial Black', 'Impact', sans-serif;
    --font-sans: 'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif;
    --font-mono: 'Space Mono', 'Consolas', 'Courier New', monospace;
  }
  html, body {
    margin: 0;
    padding: 0;
    background: var(--bg);
    color: var(--ink);
    font-family: var(--font-sans);
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .slide {
    width: 1080px;
    height: 1350px;
    border: none;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    page-break-after: always;
    break-after: page;
    background-size: 36px 36px;
  }
  .slide:last-child {
    page-break-after: auto;
    break-after: auto;
  }
  .theme-cream {
    background-color: #FFF7E8;
    background-image:
      linear-gradient(to right, rgba(23, 23, 23, 0.08) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(23, 23, 23, 0.08) 1px, transparent 1px);
  }
  .theme-teal {
    background-color: #38D8C4;
    background-image:
      linear-gradient(to right, rgba(23, 23, 23, 0.09) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(23, 23, 23, 0.09) 1px, transparent 1px);
  }
  .theme-yellow {
    background-color: #FFDE43;
    background-image:
      linear-gradient(to right, rgba(23, 23, 23, 0.08) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(23, 23, 23, 0.08) 1px, transparent 1px);
  }
  .theme-pink {
    background-color: #FF5793;
    background-image:
      linear-gradient(to right, rgba(23, 23, 23, 0.09) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(23, 23, 23, 0.09) 1px, transparent 1px);
  }
  .top-bar {
    background: var(--ink);
    color: var(--bg);
    font-family: var(--font-mono);
    font-size: 16px;
    font-weight: 700;
    padding: 15px 38px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 4px solid var(--ink);
    letter-spacing: 0.05em;
    position: relative;
    z-index: 3;
    flex-shrink: 0;
  }
  .top-bar-left {
    display: inline-flex;
    align-items: center;
    gap: 10px;
  }
  .top-bar-badge {
    padding: 4px 14px;
    border: 2.5px solid var(--bg);
    font-size: 14px;
    font-weight: 700;
    text-transform: uppercase;
  }
  .bottom-bar {
    background: var(--yellow);
    color: var(--ink);
    border-top: 4px solid var(--ink);
    padding: 15px 38px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: var(--font-mono);
    font-size: 15px;
    font-weight: 700;
    position: relative;
    z-index: 3;
    flex-shrink: 0;
  }
  .bottom-paper { background: var(--paper); color: var(--ink); }
  .bottom-teal { background: var(--teal); color: var(--ink); }
  .bottom-yellow { background: var(--yellow); color: var(--ink); }

  .page-content {
    flex: 1;
    padding: 34px 44px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 18px;
    position: relative;
    z-index: 2;
  }
  .memphis-label {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: var(--font-mono);
    font-weight: 700;
    font-size: 15px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    padding: 7px 16px;
    border: 3.5px solid var(--ink);
    box-shadow: 5px 5px 0px var(--ink);
    color: var(--ink);
    width: fit-content;
  }
  .display-title {
    font-family: var(--font-display);
    font-weight: 900;
    text-transform: uppercase;
    line-height: 0.96;
    letter-spacing: -0.02em;
  }
  .title-cream, .title-teal {
    color: var(--ink);
    text-shadow:
      4px 4px 0px var(--yellow),
      8px 8px 0px var(--pink);
  }
  .title-yellow {
    color: var(--ink);
    text-shadow:
      4px 4px 0px var(--paper),
      8px 8px 0px var(--pink);
  }
  .title-pink {
    color: var(--paper);
    -webkit-text-stroke: 3px var(--ink);
    text-shadow:
      5px 5px 0px var(--yellow),
      9px 9px 0px var(--ink);
  }
  .title-banner-pill {
    display: inline-block;
    margin-top: 10px;
    padding: 6px 18px;
    border: 4px solid var(--ink);
    box-shadow: 6px 6px 0px var(--ink);
    line-height: 1.05;
    text-shadow: none;
    color: var(--ink);
    -webkit-text-stroke: 0;
  }
  .card {
    background: var(--paper);
    border: 4px solid var(--ink);
    box-shadow: 8px 8px 0px var(--ink);
    position: relative;
  }
  .os-window {
    background: var(--paper);
    border: 4px solid var(--ink);
    box-shadow: 8px 8px 0px var(--ink);
    overflow: hidden;
    position: relative;
  }
  .window-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 9px 18px;
    border-bottom: 4px solid var(--ink);
    font-family: var(--font-mono);
    font-size: 14px;
    font-weight: 700;
    text-transform: uppercase;
  }
  .dots {
    display: flex;
    gap: 7px;
    align-items: center;
  }
  .dot {
    width: 13px;
    height: 13px;
    border-radius: 999px;
    border: 2.5px solid var(--ink);
    display: inline-block;
  }
  .window-tag {
    padding: 2px 10px;
    border: 2.5px solid var(--ink);
    font-size: 12px;
    font-weight: 700;
    background: var(--yellow);
    color: var(--ink);
  }
  .tag {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: var(--font-mono);
    font-size: 13px;
    font-weight: 700;
    padding: 5px 12px;
    border: 2.5px solid var(--ink);
    background: var(--bg);
    color: var(--ink);
    box-shadow: 3px 3px 0px var(--ink);
  }
  .bg-yellow { background-color: var(--yellow); color: var(--ink); }
  .bg-pink { background-color: var(--pink); color: var(--ink); }
  .bg-teal { background-color: var(--teal); color: var(--ink); }
  .bg-blue { background-color: var(--blue); color: #FFFFFF; }
  .bg-paper { background-color: var(--paper); color: var(--ink); }
  .bg-cream { background-color: var(--bg); color: var(--ink); }
  .bg-ink { background-color: var(--ink); color: var(--bg); }

  .kpi-strip {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }
  .kpi-card {
    background: var(--ink);
    color: var(--bg);
    border: 3.5px solid var(--ink);
    box-shadow: 6px 6px 0px var(--pink);
    padding: 14px 18px;
  }
  .kpi-value {
    font-family: var(--font-display);
    font-size: 32px;
    line-height: 1.05;
    color: var(--yellow);
    text-transform: uppercase;
  }
  .kpi-label {
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 700;
    color: var(--teal);
    text-transform: uppercase;
    margin-top: 4px;
  }
  .timeline-stack {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .timeline-card {
    background: var(--paper);
    border: 4px solid var(--ink);
    box-shadow: 7px 7px 0px var(--ink);
    padding: 18px 24px;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
  }
  .insight-grid-3 {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }
  .insight-grid-2 {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 18px;
  }
  .insight-card {
    background: var(--paper);
    border: 3.5px solid var(--ink);
    box-shadow: 6px 6px 0px var(--ink);
    padding: 18px 20px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .quote-card {
    background: var(--paper);
    border: 4px solid var(--ink);
    box-shadow: 7px 7px 0px var(--ink);
    padding: 18px 24px;
  }
  .cta-panel {
    background: var(--yellow);
    border: 4.5px solid var(--ink);
    box-shadow: 9px 9px 0px var(--ink);
    padding: 22px 26px;
  }
  .corner-deco {
    position: absolute;
    pointer-events: none;
    z-index: 1;
  }
`;

export const ICONS = {
  mic: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square"><rect x="9" y="2" width="6" height="11" rx="3" fill="currentColor" fill-opacity="0.2"/><path d="M5 10v2a7 7 0 0 0 14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/></svg>`,
  cassette: `<svg width="18" height="14" viewBox="0 0 24 18" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="1.5" y="1.5" width="21" height="15" fill="currentColor" fill-opacity="0.15"/><circle cx="7.5" cy="8.5" r="2.2"/><circle cx="16.5" cy="8.5" r="2.2"/><line x1="7.5" y1="8.5" x2="16.5" y2="8.5"/><polygon points="5,16.5 7,12.5 17,12.5 19,16.5" fill="currentColor"/></svg>`,
  globe: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><line x1="2.5" y1="12" x2="21.5" y2="12"/></svg>`,
  linkedin: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="2" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="6" y="10" width="2.8" height="8"/><circle cx="7.4" cy="7" r="1.5"/><path d="M11.5 10h2.6v1.2c.6-.8 1.5-1.4 2.7-1.4 2 0 3.2 1.3 3.2 3.7V18h-2.8v-4c0-1.1-.4-1.8-1.4-1.8s-1.5.7-1.5 1.8v4h-2.8v-8z"/></svg>`,
  arrowRight: `<svg width="16" height="14" viewBox="0 0 20 16" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="square"><line x1="2" y1="8" x2="16" y2="8"/><polyline points="11,3 17,8 11,13"/></svg>`,
  check: `<svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square"><polyline points="4,10 8.5,14.5 16,5.5"/></svg>`,
  bolt: `<svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><polygon points="11,1 3,11 9.5,11 8,19 17,8.5 10.5,8.5"/></svg>`,
  graph: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="5" cy="12" r="3" fill="currentColor"/><circle cx="18" cy="6" r="3" fill="currentColor"/><circle cx="18" cy="18" r="3" fill="currentColor"/><line x1="8" y1="11" x2="15" y2="7"/><line x1="8" y1="13" x2="15" y2="17"/></svg>`,
  terminal: `<svg width="16" height="15" viewBox="0 0 24 22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square"><rect x="2" y="2" width="20" height="18"/><polyline points="6,8 10,11 6,14"/><line x1="12" y1="14" x2="18" y2="14"/></svg>`,
  play: `<svg width="13" height="14" viewBox="0 0 16 16" fill="currentColor"><polygon points="3,2 14,8 3,14"/></svg>`,
  bookmark: `<svg width="14" height="15" viewBox="0 0 20 22" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M4 2h12v18l-6-4-6 4V2z"/></svg>`
};

const portraitCache = new Map();

export function loadPortraitDataUri(filename = 'arun-portrait-memphis.jpg') {
  if (portraitCache.has(filename)) {
    return portraitCache.get(filename);
  }
  const fullPath = path.resolve('public/images', filename);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Portrait image not found: ${fullPath}`);
  }
  const b64 = fs.readFileSync(fullPath).toString('base64');
  const uri = `data:image/jpeg;base64,${b64}`;
  portraitCache.set(filename, uri);
  return uri;
}

export function renderCornerDecos(theme = 'cream') {
  const accentA = theme === 'yellow' ? '#FF5793' : '#FFDE43';
  const accentB = theme === 'pink' ? '#FFDE43' : '#38D8C4';
  return `
    <!-- Subtle Top-Right Halftone Dot Matrix (Corner Only) -->
    <svg class="corner-deco" style="top: 66px; right: 20px; width: 92px; height: 92px; opacity: 0.35;" viewBox="0 0 80 80" aria-hidden="true">
      ${[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => `<circle cx="${12 + c * 18}" cy="${12 + r * 18}" r="4" fill="#171717"/>`).join('')).join('')}
    </svg>
    <!-- Subtle Bottom-Right Memphis Zigzag Stamp -->
    <svg class="corner-deco" style="bottom: 62px; right: 18px; width: 110px; height: 34px; opacity: 0.7;" viewBox="0 0 110 34" aria-hidden="true">
      <polyline points="4,28 20,8 36,28 52,8 68,28 84,8 100,28" fill="none" stroke="#171717" stroke-width="4.5" stroke-linecap="square" stroke-linejoin="miter"/>
      <circle cx="14" cy="10" r="4.5" fill="${accentA}" stroke="#171717" stroke-width="2"/>
      <rect x="94" y="18" width="9" height="9" fill="${accentB}" stroke="#171717" stroke-width="2"/>
    </svg>
  `;
}

export function renderPortraitWindow(dataUri, fileName = 'PORTRAIT.BMP', caption = 'ARUN JOSE // HOST', barBg = 'var(--pink)') {
  return `
    <div class="os-window" style="background: var(--paper);">
      <div class="window-bar" style="background: ${barBg}; color: var(--ink); padding: 7px 12px; font-size: 12px;">
        <div class="dots">
          <span class="dot bg-yellow" style="width:10px;height:10px;"></span>
          <span class="dot bg-teal" style="width:10px;height:10px;"></span>
          <span style="margin-left:4px;">${fileName}</span>
        </div>
        <span>8-BIT</span>
      </div>
      <div style="padding: 10px; background: var(--paper);">
        <img src="${dataUri}" alt="${caption}" style="width: 100%; height: 222px; object-fit: cover; object-position: center 20%; border: 3px solid var(--ink); display: block;" />
        <div style="margin-top: 8px; background: var(--yellow); border: 2.5px solid var(--ink); padding: 5px 8px; font-family: var(--font-mono); font-weight: 700; font-size: 12px; text-align: center; color: var(--ink);">
          ${caption}
        </div>
      </div>
    </div>
  `;
}

export function renderCassetteTapeSvg(sideLabel = 'SIDE A // FM.86', titleText = 'SYSTEMS & SIGNALS FM') {
  return `
    <svg viewBox="0 0 540 128" style="width: 100%; height: auto; display: block; border: 3px solid #171717; background: #171717;">
      <!-- Cassette Body -->
      <rect x="14" y="12" width="276" height="104" rx="4" fill="#FFDE43" stroke="#FFF7E8" stroke-width="2.5" />
      <rect x="26" y="21" width="252" height="60" fill="#FFF7E8" stroke="#171717" stroke-width="2.5" />
      <rect x="26" y="21" width="252" height="17" fill="#FF5793" stroke="#171717" stroke-width="2" />
      <text x="34" y="33" font-family="Space Mono, monospace" font-size="9.5" font-weight="700" fill="#171717">${sideLabel}</text>

      <!-- Tape Window & Spools -->
      <rect x="64" y="44" width="176" height="30" fill="#171717" />
      <g transform="translate(102, 59)">
        <circle cx="0" cy="0" r="10.5" fill="#FFF7E8" stroke="#38D8C4" stroke-width="2.5" />
        <line x1="-10" y1="0" x2="10" y2="0" stroke="#171717" stroke-width="2.5" />
        <line x1="0" y1="-10" x2="0" y2="10" stroke="#171717" stroke-width="2.5" />
      </g>
      <g transform="translate(202, 59)">
        <circle cx="0" cy="0" r="10.5" fill="#FFF7E8" stroke="#FF5793" stroke-width="2.5" />
        <line x1="-10" y1="0" x2="10" y2="0" stroke="#171717" stroke-width="2.5" />
        <line x1="0" y1="-10" x2="0" y2="10" stroke="#171717" stroke-width="2.5" />
      </g>
      <polygon points="56,116 70,91 234,91 248,116" fill="#38D8C4" stroke="#171717" stroke-width="2.5" />
      <circle cx="105" cy="104" r="3.5" fill="#171717" />
      <circle cx="199" cy="104" r="3.5" fill="#171717" />

      <!-- Right Studio Equalizer Bars -->
      <text x="312" y="29" font-family="Space Mono, monospace" font-size="10.5" font-weight="700" fill="#38D8C4">${titleText}</text>
      <g transform="translate(312, 42)">
        <rect x="0" y="18" width="20" height="34" fill="#38D8C4" />
        <rect x="28" y="8" width="20" height="44" fill="#FFDE43" />
        <rect x="56" y="22" width="20" height="30" fill="#FF5793" />
        <rect x="84" y="4" width="20" height="48" fill="#377AF5" />
        <rect x="112" y="14" width="20" height="38" fill="#38D8C4" />
        <rect x="140" y="6" width="20" height="46" fill="#FFDE43" />
        <rect x="168" y="20" width="20" height="32" fill="#FF5793" />
      </g>
      <text x="312" y="114" font-family="Space Mono, monospace" font-size="10" font-weight="700" fill="#FFF7E8">SPOTIFY • APPLE • YOUTUBE</text>
    </svg>
  `;
}

export function renderAudioWaveformBar(titleText = 'STEREO BROADCAST // SYSTEMS & SIGNALS FM') {
  const heights = [14, 26, 18, 32, 22, 34, 16, 28, 36, 20, 30, 14, 24, 34, 18, 28, 16, 26, 32, 20];
  const colors = ['#38D8C4', '#FFDE43', '#FF5793', '#377AF5'];
  const bars = heights
    .map((h, i) => {
      const x = i * 13;
      const y = Math.round((38 - h) / 2);
      return `<rect x="${x}" y="${y}" width="8" height="${h}" fill="${colors[i % colors.length]}" />`;
    })
    .join('');

  return `
    <div style="background: #171717; border: 3.5px solid #171717; padding: 12px 20px; display: flex; align-items: center; justify-content: space-between; gap: 18px;">
      <div style="display: flex; align-items: center; gap: 12px; color: #FFF7E8;">
        <span style="display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; background: #FF5793; color: #171717; border: 2px solid #FFF7E8;">
          ${ICONS.play}
        </span>
        <div>
          <div style="font-family: var(--font-mono); font-size: 13px; font-weight: 700; color: #FFDE43;">${titleText}</div>
          <div style="font-family: var(--font-mono); font-size: 11px; color: #38D8C4;">DOLBY NR: ON • AUDIO + SHOW NOTES</div>
        </div>
      </div>
      <svg viewBox="0 0 260 38" style="width: 240px; height: 36px; flex-shrink: 0;">${bars}</svg>
    </div>
  `;
}

export function renderClosingCta({ epBadge, headline, subtitle, urlText = 'iamarunjose.github.io/portfolio/media', portraitDataUri }) {
  return `
    <div class="cta-panel">
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 20px;">
        <div style="flex: 1;">
          <span class="memphis-label bg-teal" style="font-size: 13px; padding: 4px 12px; box-shadow: 3px 3px 0px var(--ink);">
            ${ICONS.mic}
            <span>${epBadge}</span>
          </span>
          <div style="font-family: var(--font-display); font-weight: 900; font-size: 27px; text-transform: uppercase; line-height: 1.08; margin-top: 10px; color: var(--ink);">
            ${headline}
          </div>
          <p style="font-size: 15px; font-weight: 600; line-height: 1.38; color: var(--ink); margin-top: 6px;">
            ${subtitle}
          </p>
          <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px;">
            <span class="tag bg-paper">${ICONS.globe} ${urlText}</span>
            <span class="tag bg-paper">${ICONS.linkedin} /in/iamarunjose</span>
          </div>
        </div>
        <div style="background: var(--paper); border: 3.5px solid var(--ink); box-shadow: 5px 5px 0px var(--ink); padding: 12px 16px; display: flex; align-items: center; gap: 12px; flex-shrink: 0;">
          <img src="${portraitDataUri}" alt="Arun Jose" style="width: 74px; height: 88px; object-fit: cover; object-position: center 20%; border: 3px solid var(--ink); display: block;" />
          <div style="font-family: var(--font-mono); font-size: 11px; font-weight: 700; line-height: 1.75; white-space: nowrap;">
            <div><span style="background: var(--yellow); padding: 1px 5px; border: 2px solid var(--ink); margin-right: 4px;">HOST</span> ARUN JOSE</div>
            <div><span style="background: var(--teal); padding: 1px 5px; border: 2px solid var(--ink); margin-right: 4px;">ROLE</span> SWE @ SIEMENS ENERGY</div>
            <div><span style="background: var(--pink); padding: 1px 5px; border: 2px solid var(--ink); margin-right: 4px;">SHOW</span> SYSTEMS &amp; SIGNALS FM</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function renderCarouselBundle({
  outDir,
  pdfName,
  title,
  slidesHtml,
  artifactPrefix = null,
  copyPdfToArtifacts = true,
  width = 1080,
  height = 1350,
  extraCss = ''
}) {
  fs.mkdirSync(outDir, { recursive: true });

  const dimensionCss = `
    @page {
      size: ${width}px ${height}px;
      margin: 0;
    }
    html, body {
      width: ${width}px;
      margin: 0;
      padding: 0;
    }
    .slide {
      width: ${width}px;
      height: ${height}px;
    }
  `;

  const combinedHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
  ${SHARED_GOOGLE_FONTS_LINK}
  <style>${SHARED_CSS}\n${dimensionCss}\n${extraCss}</style>
</head>
<body>
  ${slidesHtml.join('\n')}
</body>
</html>`;

  const combinedHtmlPath = path.join(outDir, 'index.html');
  fs.writeFileSync(combinedHtmlPath, combinedHtml);

  for (let i = 0; i < slidesHtml.length; i++) {
    const pageNum = i + 1;
    const singleHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${title} — Page ${pageNum}</title>
  ${SHARED_GOOGLE_FONTS_LINK}
  <style>${SHARED_CSS}\n${dimensionCss}\n${extraCss}\nhtml, body { width: ${width}px; height: ${height}px; overflow: hidden; }</style>
</head>
<body>
  ${slidesHtml[i]}
</body>
</html>`;
    const singleHtmlPath = path.join(outDir, `page-${pageNum}.html`);
    fs.writeFileSync(singleHtmlPath, singleHtml);

    const pngPath = path.join(outDir, `page-${pageNum}.png`);
    const fileUrl = `file:///${singleHtmlPath.replace(/\\/g, '/')}`;

    execFileSync(CHROME_PATH, [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--hide-scrollbars',
      '--virtual-time-budget=3000',
      `--window-size=${width},${height}`,
      `--screenshot=${pngPath}`,
      fileUrl
    ]);

    if (artifactPrefix) {
      fs.copyFileSync(pngPath, path.join(ARTIFACT_DIR, `${artifactPrefix}-page-${pageNum}.png`));
    }
  }

  const pdfPath = path.join(outDir, pdfName);
  const combinedUrl = `file:///${combinedHtmlPath.replace(/\\/g, '/')}`;
  execFileSync(CHROME_PATH, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--no-pdf-header-footer',
    '--virtual-time-budget=3000',
    `--print-to-pdf=${pdfPath}`,
    combinedUrl
  ]);

  if (copyPdfToArtifacts) {
    fs.copyFileSync(pdfPath, path.join(ARTIFACT_DIR, pdfName));
  }

  console.log(`Rendered ${slidesHtml.length}-page PDF (${pdfName}) + PNGs in ${outDir}`);
  return pdfPath;
}

