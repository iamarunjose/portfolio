import fs from 'node:fs';
import path from 'node:path';
import {
  ARTIFACT_DIR,
  ICONS,
  loadPortraitDataUri,
  renderCornerDecos,
  renderCassetteTapeSvg,
  renderCarouselBundle
} from './lib/memphis-pdf-kit.mjs';

const portraitSmile = loadPortraitDataUri('arun-portrait-memphis-smile.jpg');

const OUT_DIR = path.resolve('public/podcast-carousels/prelaunch-posters');

const POSTER_FILENAMES = [
  'poster-day-14-portfolio-split.png',
  'poster-day-10-intro-music-vote.png',
  'poster-day-07-multi-agent-team.png',
  'poster-day-01-notify-countdown.png'
];

const extraCss = `
  .sq-frame {
    flex: 1;
    padding: 52px 66px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 16px;
    position: relative;
    z-index: 2;
    height: 100%;
  }
  .sq-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-shrink: 0;
  }
  .sq-brand-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: var(--ink);
    color: var(--bg);
    font-family: var(--font-mono);
    font-size: 14.5px;
    font-weight: 700;
    padding: 6px 14px;
    border: 3px solid var(--ink);
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
  .sq-page-pill {
    font-family: var(--font-mono);
    font-size: 14.5px;
    font-weight: 700;
    padding: 6px 14px;
    border: 3px solid var(--ink);
    box-shadow: 4px 4px 0px var(--ink);
    color: var(--ink);
    text-transform: uppercase;
  }
  .sq-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    flex-shrink: 0;
    padding-top: 4px;
  }
  .sq-meta-pill {
    font-family: var(--font-mono);
    font-size: 14px;
    font-weight: 700;
    padding: 7px 14px;
    border: 3px solid var(--ink);
    background: var(--paper);
    color: var(--ink);
    text-transform: uppercase;
  }
  .sq-cta-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: var(--font-mono);
    font-size: 14.5px;
    font-weight: 700;
    padding: 7px 16px;
    border: 3px solid var(--ink);
    box-shadow: 4px 4px 0px var(--ink);
    color: var(--ink);
    text-transform: uppercase;
  }
  .sq-middle {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 18px;
  }
  .sq-title-pink {
    color: var(--paper);
    -webkit-text-stroke: 2.5px var(--ink);
    text-shadow: 4px 4px 0px var(--yellow), 8px 8px 0px var(--ink);
  }
  /* Tuck corner decos strictly inside outer 52px x 66px safe bleed zone */
  .corner-deco:nth-of-type(1) {
    top: 6px !important;
    right: 10px !important;
    width: 42px !important;
    height: 42px !important;
    opacity: 0.28 !important;
  }
  .corner-deco:nth-of-type(2) {
    bottom: 8px !important;
    right: 18px !important;
    width: 82px !important;
    height: 24px !important;
    opacity: 0.5 !important;
  }
`;

function renderPosterHeader(leftText, rightBadgeText, rightBg = 'bg-yellow') {
  return `
    <div class="sq-header">
      <div class="sq-brand-pill">
        ${ICONS.mic}
        <span>${leftText}</span>
      </div>
      <div class="sq-page-pill ${rightBg}">${rightBadgeText}</div>
    </div>
  `;
}

function renderPosterFooter(leftText, rightText, rightBg = 'bg-yellow') {
  return `
    <div class="sq-footer">
      <div class="sq-meta-pill">${leftText}</div>
      <div class="sq-cta-pill ${rightBg}">
        <span>${rightText}</span>
      </div>
    </div>
  `;
}

function renderVoteWaveformBar() {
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
          <div style="font-family: var(--font-mono); font-size: 13px; font-weight: 700; color: #FFDE43;">20-SEC DUAL TRACK PREVIEW // SYNTH ENGINE AUDIO</div>
          <div style="font-family: var(--font-mono); font-size: 11px; color: #38D8C4;">OPTION A VS. OPTION B &bull; VOTE IN COMMENTS</div>
        </div>
      </div>
      <svg viewBox="0 0 260 38" style="width: 240px; height: 36px; flex-shrink: 0;">${bars}</svg>
    </div>
  `;
}

function renderArcadeMascotMiniStrip() {
  const mascots = [
    { name: 'AJ-BOT', bg: 'var(--teal)', eye: '#171717' },
    { name: 'BYTE', bg: 'var(--yellow)', eye: '#377AF5' },
    { name: 'SPARK', bg: 'var(--pink)', eye: '#FFDE43' },
    { name: 'NODE', bg: 'var(--blue)', eye: '#FFFFFF', textWhite: true },
    { name: 'PIXEL', bg: 'var(--paper)', eye: '#FF5793' }
  ];

  return `
    <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px;">
      ${mascots
        .map(
          (m) => `
        <div style="background: ${m.bg}; border: 2.5px solid var(--ink); box-shadow: 3px 3px 0px var(--ink); padding: 6px 4px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 4px;">
          <svg width="24" height="20" viewBox="0 0 24 20" aria-hidden="true">
            <rect x="2" y="2" width="20" height="16" fill="#FFFDF9" stroke="#171717" stroke-width="2.2" />
            <rect x="6" y="7" width="4" height="4" fill="${m.eye === '#FFFFFF' ? '#171717' : m.eye}" />
            <rect x="14" y="7" width="4" height="4" fill="${m.eye === '#FFFFFF' ? '#171717' : m.eye}" />
            <rect x="7" y="13" width="10" height="2" fill="#171717" />
          </svg>
          <span style="font-family: var(--font-mono); font-size: 11px; font-weight: 700; line-height: 1; color: ${m.textWhite ? '#FFFFFF' : 'var(--ink)'};">${m.name}</span>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

// POSTER 1: Day -14 — Anti-Boring Portfolio Split (Cream)
const poster1 = `
  <section class="slide theme-cream">
    ${renderCornerDecos('cream')}
    <div class="sq-frame">
      ${renderPosterHeader('ARUN JOSE // PORTFOLIO PREVIEW', 'DAY -14', 'bg-yellow')}

      <div class="sq-middle" style="gap: 18px;">
        <span class="memphis-label bg-pink" style="transform: rotate(-1.5deg); font-size: 15.5px;">
          ${ICONS.bolt}
          <span>ANTI-BORING PORTFOLIO DEBATE</span>
        </span>

        <h1 class="display-title title-cream" style="font-size: 52px; line-height: 1.0;">
          99% OF DEV PORTFOLIOS<br />
          VS. <span class="title-banner-pill bg-teal" style="margin-top: 6px; padding: 4px 18px;">MINE</span>
        </h1>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 22px; align-items: stretch;">
          <!-- Left: Generic Dark Template -->
          <div style="background: #1C2029; border: 4px solid var(--ink); box-shadow: 7px 7px 0px #8B93A3; display: flex; flex-direction: column; justify-content: space-between; overflow: hidden;">
            <div style="background: #282D39; border-bottom: 3px solid #3C4354; padding: 10px 16px; display: flex; align-items: center; justify-content: space-between; font-family: var(--font-mono); font-size: 13.5px; font-weight: 700; color: #9EA7BA;">
              <span>TEMPLATE_DARK_V9.HTML</span>
              <span>SAME OLD</span>
            </div>

            <div style="padding: 20px; display: flex; flex-direction: column; gap: 14px; flex: 1; justify-content: center;">
              <div style="font-family: var(--font-mono); font-size: 13px; color: #7C8496; border: 2px solid #384052; padding: 5px 10px; width: fit-content;">
                DEFAULT DARK THEME
              </div>
              <div style="font-family: var(--font-sans); font-size: 25px; font-weight: 800; line-height: 1.15; color: #AEB6C7;">
                &ldquo;Hi, I&rsquo;m a Software Developer...&rdquo;
              </div>
              <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 4px;">
                <div style="background: #252A36; border: 2px solid #353C4D; padding: 11px 14px; font-family: var(--font-mono); font-size: 14px; color: #8D96AA;">
                  &bull; Muted Bento Card #01
                </div>
                <div style="background: #252A36; border: 2px solid #353C4D; padding: 11px 14px; font-family: var(--font-mono); font-size: 14px; color: #8D96AA;">
                  &bull; Copy-Paste Stack Icons
                </div>
                <div style="background: #252A36; border: 2px solid #353C4D; padding: 11px 14px; font-family: var(--font-mono); font-size: 14px; color: #8D96AA;">
                  &bull; Zero Personality
                </div>
              </div>
            </div>

            <div style="background: #282D39; border-top: 3px solid #3C4354; padding: 12px 16px; font-family: var(--font-mono); font-size: 14px; font-weight: 700; color: #B4BCCF; text-align: center;">
              BLENDS INTO THE CROWD
            </div>
          </div>

          <!-- Right: 1986 Memphis Poster -->
          <div class="os-window" style="display: flex; flex-direction: column; justify-content: space-between;">
            <div class="window-bar bg-yellow" style="padding: 10px 16px; font-size: 13.5px;">
              <div class="dots">
                <span class="dot bg-pink"></span>
                <span class="dot bg-teal"></span>
                <span style="margin-left: 6px;">MEMPHIS_1986.SYS</span>
              </div>
              <span class="window-tag" style="background: var(--paper);">LIVE SOON</span>
            </div>

            <div style="padding: 18px; background-color: #FFF7E8; background-image: linear-gradient(to right, rgba(23,23,23,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(23,23,23,0.07) 1px, transparent 1px); background-size: 22px 22px; flex: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 12px;">
              <div style="font-family: var(--font-mono); font-size: 13px; font-weight: 700; background: var(--pink); color: var(--ink); border: 2.5px solid var(--ink); box-shadow: 3px 3px 0px var(--ink); padding: 4px 10px; width: fit-content; transform: rotate(-1deg);">
                1986 MEMPHIS + NEO-BRUTALISM
              </div>

              <div style="display: flex; flex-direction: column; gap: 10px;">
                <div style="background: var(--paper); border: 3px solid var(--ink); box-shadow: 4px 4px 0px var(--ink); padding: 10px 14px; display: flex; align-items: center; justify-content: space-between;">
                  <span style="font-family: var(--font-display); font-size: 17px; color: var(--ink);">KNOWLEDGE GRAPH UI</span>
                  <span style="font-family: var(--font-mono); font-size: 12.5px; font-weight: 700; background: var(--teal); padding: 2px 7px; border: 2px solid var(--ink);">EXPLORE</span>
                </div>
                <div style="background: var(--paper); border: 3px solid var(--ink); box-shadow: 4px 4px 0px var(--ink); padding: 10px 14px; display: flex; align-items: center; justify-content: space-between;">
                  <span style="font-family: var(--font-display); font-size: 17px; color: var(--ink);">FM.86 SOUNDBOARD</span>
                  <span style="font-family: var(--font-mono); font-size: 12.5px; font-weight: 700; background: var(--yellow); padding: 2px 7px; border: 2px solid var(--ink);">SYNTH</span>
                </div>
              </div>

              <div>
                <div style="font-family: var(--font-mono); font-size: 12px; font-weight: 700; color: var(--ink); margin-bottom: 6px; text-transform: uppercase;">
                  5 FSM ARCADE MASCOTS:
                </div>
                ${renderArcadeMascotMiniStrip()}
              </div>
            </div>

            <div style="background: var(--teal); border-top: 4px solid var(--ink); padding: 12px 16px; font-family: var(--font-mono); font-size: 14px; font-weight: 700; color: var(--ink); text-align: center;">
              IMPOSSIBLE TO SCROLL PAST
            </div>
          </div>
        </div>

        <div style="background: var(--ink); border: 4px solid var(--ink); box-shadow: 7px 7px 0px var(--yellow); padding: 16px 24px; text-align: center;">
          <p style="font-family: var(--font-mono); font-size: 17.5px; font-weight: 700; line-height: 1.35; color: #FFF7E8;">
            <span style="color: var(--yellow);">MEMORABLE OR TOO BOLD?</span> DROP YOUR HONEST TAKE IN THE COMMENTS.
          </p>
        </div>
      </div>

      ${renderPosterFooter('LAUNCHING IN 14 DAYS // NO TEMPLATE', 'COMMENT YOUR PICK &darr;', 'bg-yellow')}
    </div>
  </section>
`;

// POSTER 2: Wave 2 — Option A vs Option B Retro Intro Music Card (Teal)
const poster2 = `
  <section class="slide theme-teal">
    ${renderCornerDecos('teal')}
    <div class="sq-frame">
      ${renderPosterHeader('SYSTEMS &amp; SIGNALS FM // AUDIO VOTE', 'EP.00 VOTE', 'bg-pink')}

      <div class="sq-middle" style="gap: 18px;">
        <span class="memphis-label bg-yellow" style="transform: rotate(1deg); font-size: 15.5px;">
          ${ICONS.cassette}
          <span>GENERATED PURELY IN CODE</span>
        </span>

        <h1 class="display-title title-teal" style="font-size: 50px; line-height: 1.0;">
          PICK MY PODCAST<br />
          INTRO MUSIC <span class="title-banner-pill bg-yellow" style="margin-top: 6px; padding: 4px 18px;">A OR B?</span>
        </h1>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 22px; align-items: stretch;">
          <!-- Option A -->
          <div class="os-window" style="display: flex; flex-direction: column; justify-content: space-between;">
            <div class="window-bar bg-yellow" style="padding: 10px 18px; font-size: 14.5px;">
              <div class="dots">
                <span class="dot bg-pink"></span>
                <span class="dot bg-teal"></span>
                <span style="margin-left: 6px;">OPTION A // TRACK 01</span>
              </div>
              <span class="window-tag" style="background: var(--paper);">FM.86</span>
            </div>

            <div style="padding: 20px 22px; background: var(--paper); flex: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 14px;">
              <svg viewBox="0 0 320 120" style="width: 100%; height: auto; border: 3px solid #171717; background: #171717; display: block;">
                <rect x="14" y="12" width="292" height="96" rx="4" fill="#FFDE43" stroke="#FFF7E8" stroke-width="2.5" />
                <rect x="28" y="21" width="264" height="56" fill="#FFF7E8" stroke="#171717" stroke-width="2.5" />
                <rect x="28" y="21" width="264" height="17" fill="#FF5793" stroke="#171717" stroke-width="2" />
                <text x="38" y="33" font-family="Space Mono, monospace" font-size="10" font-weight="700" fill="#171717">SIDE A // MEMPHIS FM</text>
                <rect x="70" y="45" width="180" height="26" fill="#171717" />
                <circle cx="108" cy="58" r="9.5" fill="#FFF7E8" stroke="#38D8C4" stroke-width="2.5" />
                <circle cx="212" cy="58" r="9.5" fill="#FFF7E8" stroke="#FF5793" stroke-width="2.5" />
                <line x1="99" y1="58" x2="117" y2="58" stroke="#171717" stroke-width="2.5" />
                <line x1="203" y1="58" x2="221" y2="58" stroke="#171717" stroke-width="2.5" />
                <polygon points="72,108 86,86 234,86 248,108" fill="#38D8C4" stroke="#171717" stroke-width="2.5" />
              </svg>

              <div>
                <div style="font-family: var(--font-display); font-size: 26px; line-height: 1.1; color: var(--ink);">
                  1980s MEMPHIS FM
                </div>
                <p style="font-size: 19.5px; font-weight: 600; line-height: 1.38; color: #1E1E1E; margin-top: 8px;">
                  Warm analog bass, crisp snare groove &amp; high-energy retro broadcast vibe.
                </p>
              </div>

              <div class="tag bg-pink" style="font-size: 13.5px; padding: 6px 12px; width: fit-content;">
                01-main-intro-theme.wav
              </div>
            </div>
          </div>

          <!-- Option B -->
          <div class="os-window" style="display: flex; flex-direction: column; justify-content: space-between;">
            <div class="window-bar bg-blue" style="padding: 10px 18px; font-size: 14.5px; color: #FFFFFF;">
              <div class="dots">
                <span class="dot bg-yellow"></span>
                <span class="dot bg-paper"></span>
                <span style="margin-left: 6px;">OPTION B // TRACK 02</span>
              </div>
              <span class="window-tag">1984</span>
            </div>

            <div style="padding: 20px 22px; background: var(--paper); flex: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 14px;">
              <svg viewBox="0 0 320 120" style="width: 100%; height: auto; border: 3px solid #171717; background: #FFF7E8; display: block;">
                <rect x="64" y="10" width="192" height="92" rx="4" fill="#FFFDF9" stroke="#171717" stroke-width="3" />
                <rect x="78" y="20" width="164" height="54" fill="#377AF5" stroke="#171717" stroke-width="2.5" />
                <text x="160" y="36" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#FFFFFF">HELLO_WORLD.SYS</text>
                <rect x="106" y="56" width="14" height="10" fill="#FFDE43" />
                <rect x="126" y="50" width="14" height="16" fill="#38D8C4" />
                <rect x="146" y="46" width="14" height="20" fill="#FFFFFF" />
                <rect x="166" y="51" width="14" height="15" fill="#38D8C4" />
                <rect x="186" y="55" width="14" height="11" fill="#FFDE43" />
                <rect x="206" y="58" width="10" height="8" fill="#FF5793" />
                <rect x="168" y="84" width="56" height="7" fill="#171717" />
                <rect x="52" y="102" width="216" height="8" fill="#171717" />
              </svg>

              <div>
                <div style="font-family: var(--font-display); font-size: 26px; line-height: 1.1; color: var(--ink);">
                  1984 APPLE ERA
                </div>
                <p style="font-size: 19.5px; font-weight: 600; line-height: 1.38; color: #1E1E1E; margin-top: 8px;">
                  Clean, nostalgic chime &amp; minimal 1984 hardware startup boot feel.
                </p>
              </div>

              <div class="tag bg-blue" style="color: #FFFFFF; font-size: 13px; padding: 6px 12px; width: fit-content;">
                01-macintosh-1984-startup-intro.wav
              </div>
            </div>
          </div>
        </div>

        ${renderVoteWaveformBar()}
      </div>

      ${renderPosterFooter('WINNER OPENS EPISODE 00 MASTER CUT', 'VOTE A OR B BELOW &darr;', 'bg-yellow')}
    </div>
  </section>
`;

// POSTER 3: Day -7 — 7-Agent AI Engineering Team (Cream)
const poster3 = `
  <section class="slide theme-cream">
    ${renderCornerDecos('cream')}
    <div class="sq-frame">
      ${renderPosterHeader('AGENTIC ENGINEERING // ARCHITECTURE', 'DAY -07', 'bg-teal')}

      <div class="sq-middle" style="gap: 14px;">
        <span class="memphis-label bg-pink" style="transform: rotate(-1.5deg); font-size: 15.5px;">
          ${ICONS.terminal}
          <span>AUTHOR != VERIFIER</span>
        </span>

        <h1 class="display-title title-cream" style="font-size: 48px; line-height: 1.0;">
          MY 7-AGENT AI<br />
          ENGINEERING TEAM
        </h1>

        <div class="timeline-stack" style="gap: 11px;">
          <div class="timeline-card" style="border-left: 16px solid #377AF5; padding: 14px 20px; align-items: center;">
            <div style="flex: 1;">
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px;">
                <span style="font-family: var(--font-display); font-size: 21px; color: var(--ink);">01 // PRINCIPAL ARCHITECT</span>
                <span class="tag bg-blue" style="color: #FFFFFF; font-size: 13px; padding: 4px 10px;">READ-ONLY</span>
              </div>
              <p style="font-size: 19px; font-weight: 600; line-height: 1.3; margin-top: 5px; color: #1E1E1E;">
                Locks ADRs, API/data contracts &amp; disjoint File Ownership Maps before edits begin.
              </p>
            </div>
          </div>

          <div class="timeline-card" style="border-left: 16px solid #38D8C4; padding: 14px 20px; align-items: center;">
            <div style="flex: 1;">
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px;">
                <span style="font-family: var(--font-display); font-size: 21px; color: var(--ink);">02 // BACKEND + AI/LLM + DEVOPS</span>
                <span class="tag bg-teal" style="font-size: 13px; padding: 4px 10px;">FILE LOCKS + SANDBOX</span>
              </div>
              <p style="font-size: 19px; font-weight: 600; line-height: 1.3; margin-top: 5px; color: #1E1E1E;">
                3 scoped engineers build in isolated sandboxes with zero concurrent file collisions.
              </p>
            </div>
          </div>

          <div class="timeline-card" style="border-left: 16px solid #FFDE43; padding: 14px 20px; align-items: center;">
            <div style="flex: 1;">
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px;">
                <span style="font-family: var(--font-display); font-size: 21px; color: var(--ink);">03 // QA AUTOMATION + SECURITY</span>
                <span class="tag bg-yellow" style="font-size: 13px; padding: 4px 10px;">INDEPENDENT</span>
              </div>
              <p style="font-size: 19px; font-weight: 600; line-height: 1.3; margin-top: 5px; color: #1E1E1E;">
                QA writes tests only (forbidden from prod code); Security audits read-only.
              </p>
            </div>
          </div>

          <div class="timeline-card" style="border-left: 16px solid #FF5793; padding: 14px 20px; align-items: center;">
            <div style="flex: 1;">
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px;">
                <span style="font-family: var(--font-display); font-size: 21px; color: var(--ink);">04 // INDEPENDENT TECHNICAL CRITIC</span>
                <span class="tag bg-pink" style="font-size: 13px; padding: 4px 10px;">ZERO EDITS / SHELL</span>
              </div>
              <p style="font-size: 19px; font-weight: 600; line-height: 1.3; margin-top: 5px; color: #1E1E1E;">
                Adversarial diff &amp; evidence audit with zero write tools and zero shell access.
              </p>
            </div>
          </div>
        </div>

        <div style="background: var(--ink); border: 4px solid var(--ink); box-shadow: 7px 7px 0px var(--pink); padding: 15px 22px;">
          <div style="font-family: var(--font-mono); font-size: 13.5px; font-weight: 700; color: #FFF7E8; letter-spacing: 0.04em;">
            LIVE 60s SMOKE TEST LOG // SELF-AUDIT IN ACTION:
          </div>
          <div style="display: flex; align-items: center; flex-wrap: wrap; gap: 10px; margin-top: 10px; font-family: var(--font-mono); font-size: 14px; font-weight: 700;">
            <span style="background: var(--pink); color: var(--ink); padding: 5px 12px; border: 2.5px solid #FFF7E8;">REQUEST CHANGES</span>
            <span style="color: #FFF7E8; font-size: 18px;">&rarr;</span>
            <span style="background: var(--yellow); color: var(--ink); padding: 5px 12px; border: 2.5px solid #FFF7E8;">5 LOOPHOLES FIXED</span>
            <span style="color: #FFF7E8; font-size: 18px;">&rarr;</span>
            <span style="background: var(--teal); color: var(--ink); padding: 5px 12px; border: 2.5px solid #FFF7E8;">APPROVE WITH NOTES</span>
          </div>
        </div>
      </div>

      ${renderPosterFooter('NEXT: AGENTIC AI &bull; KNOWLEDGE GRAPHS &bull; BRIXO', 'AUTHOR != VERIFIER', 'bg-yellow')}
    </div>
  </section>
`;

// POSTER 4: Day -1 — Tomorrow 09:00 CET / Comment NOTIFY (Pink)
const poster4 = `
  <section class="slide theme-pink">
    ${renderCornerDecos('pink')}
    <div class="sq-frame">
      ${renderPosterHeader('SYSTEMS &amp; SIGNALS FM // EP.00', '24H COUNTDOWN', 'bg-yellow')}

      <div class="sq-middle" style="gap: 18px;">
        <span class="memphis-label bg-yellow" style="transform: rotate(-1.5deg); font-size: 15.5px;">
          ${ICONS.mic}
          <span>PREMIERE DROPPING TOMORROW</span>
        </span>

        <h1 class="display-title sq-title-pink" style="font-size: 52px; line-height: 0.98;">
          TOMORROW AT<br />
          09:00 CET &mdash;<br />
          EP.00 GOES LIVE.
        </h1>

        ${renderCassetteTapeSvg('SIDE A // EP.00 PREMIERE', '15 MIN • ZERO FLUFF')}

        <div class="cta-panel" style="padding: 20px 24px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 20px;">
            <div style="flex: 1;">
              <div style="font-family: var(--font-display); font-size: 26px; line-height: 1.08; color: var(--ink);">
                INDIA &rarr; GERMANY &rarr; DENMARK
              </div>
              <p style="font-size: 19px; font-weight: 700; line-height: 1.35; color: var(--ink); margin-top: 8px;">
                15-min premiere + 7-slide deck on EU tech careers, Observability &amp; Knowledge Graphs &mdash; plus Agentic AI &amp; BRIXO ahead.
              </p>
              <div style="display: inline-block; margin-top: 14px; background: var(--ink); color: var(--yellow); border: 3.5px solid var(--ink); box-shadow: 5px 5px 0px var(--teal); padding: 10px 18px; font-family: var(--font-mono); font-size: 15.5px; font-weight: 700; text-transform: uppercase;">
                COMMENT &ldquo;NOTIFY&rdquo; &rarr; I&rsquo;LL TAG YOU LIVE
              </div>
            </div>
            <img src="${portraitSmile}" alt="Arun Jose" style="width: 128px; height: 146px; object-fit: cover; object-position: center 20%; border: 4px solid var(--ink); box-shadow: 5px 5px 0px var(--ink); flex-shrink: 0;" />
          </div>
        </div>
      </div>

      ${renderPosterFooter('SYSTEMS &amp; SIGNALS FM // ARUN JOSE', 'DROP &ldquo;NOTIFY&rdquo; BELOW &darr;', 'bg-yellow')}
    </div>
  </section>
`;

renderCarouselBundle({
  outDir: OUT_DIR,
  pdfName: 'Arun_Jose_PreLaunch_Posters_Square.pdf',
  title: 'Arun Jose — LinkedIn Pre-Launch Posters (1:1 Square)',
  slidesHtml: [poster1, poster2, poster3, poster4],
  artifactPrefix: 'prelaunch-poster',
  copyPdfToArtifacts: true,
  width: 1080,
  height: 1080,
  extraCss
});

POSTER_FILENAMES.forEach((namedFile, index) => {
  const srcPng = path.join(OUT_DIR, `page-${index + 1}.png`);
  const outNamedPng = path.join(OUT_DIR, namedFile);
  const artifactNamedPng = path.join(ARTIFACT_DIR, namedFile);
  fs.copyFileSync(srcPng, outNamedPng);
  fs.copyFileSync(srcPng, artifactNamedPng);
  console.log(`Saved ${namedFile} -> ${outNamedPng} and ${artifactNamedPng}`);
});
