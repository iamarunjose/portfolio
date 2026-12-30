import path from 'node:path';
import {
  ICONS,
  loadPortraitDataUri,
  renderCornerDecos,
  renderCarouselBundle
} from './lib/memphis-pdf-kit.mjs';

const portraitMain = loadPortraitDataUri('arun-portrait-memphis.jpg');
const portraitSmile = loadPortraitDataUri('arun-portrait-memphis-smile.jpg');

const extraCss = `
  .sq-frame {
    flex: 1;
    padding: 54px 68px 54px 68px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 18px;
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
    font-size: 15px;
    font-weight: 700;
    padding: 6px 14px;
    border: 3px solid var(--ink);
    box-shadow: 4px 4px 0px var(--ink);
    color: var(--ink);
  }
  .sq-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    flex-shrink: 0;
    padding-top: 6px;
  }
  .sq-progress {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .sq-seg {
    width: 34px;
    height: 12px;
    border: 2.5px solid var(--ink);
    background: rgba(255, 253, 249, 0.72);
  }
  .sq-seg.active {
    background: var(--ink);
    box-shadow: 2px 2px 0px var(--yellow);
  }
  .sq-seg.done {
    background: var(--yellow);
  }
  .sq-swipe-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: var(--font-mono);
    font-size: 14.5px;
    font-weight: 700;
    padding: 7px 16px;
    border: 3px solid var(--ink);
    box-shadow: 4px 4px 0px var(--ink);
    background: var(--paper);
    color: var(--ink);
    text-transform: uppercase;
  }
  /* Keep corner decos subtle in outer safe zone so they never clash with header/footer */
  .corner-deco:nth-of-type(1) {
    top: 12px !important;
    right: 16px !important;
    width: 68px !important;
    height: 68px !important;
    opacity: 0.25 !important;
  }
  .corner-deco:nth-of-type(2) {
    bottom: 10px !important;
    right: 22px !important;
    width: 84px !important;
    height: 26px !important;
    opacity: 0.55 !important;
  }
  .sq-middle {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 20px;
  }
  .sq-title-pink {
    color: var(--paper);
    -webkit-text-stroke: 2.5px var(--ink);
    text-shadow: 4px 4px 0px var(--yellow), 8px 8px 0px var(--ink);
  }
`;

function renderSqHeader(tagText, slideNum, total = 7, pillBg = 'bg-yellow') {
  const numStr = String(slideNum).padStart(2, '0');
  const totStr = String(total).padStart(2, '0');
  return `
    <div class="sq-header">
      <div class="sq-brand-pill">
        ${ICONS.mic}
        <span>SYSTEMS &amp; SIGNALS FM // ${tagText}</span>
      </div>
      <div class="sq-page-pill ${pillBg}">${numStr} / ${totStr}</div>
    </div>
  `;
}

function renderSqFooter(slideNum, total = 7, ctaText = 'SWIPE NEXT', ctaBg = 'bg-paper', isPinkTheme = false) {
  const segs = Array.from({ length: total }, (_, idx) => {
    const step = idx + 1;
    const cls = step === slideNum ? 'active' : step < slideNum ? 'done' : '';
    const activePinkOverride = isPinkTheme && step === slideNum ? 'style="background: var(--yellow); box-shadow: 2px 2px 0px var(--ink);"' : '';
    return `<span class="sq-seg ${cls}" ${activePinkOverride}></span>`;
  }).join('');

  return `
    <div class="sq-footer">
      <div class="sq-progress" aria-label="Progress ${slideNum} of ${total}">
        ${segs}
      </div>
      <div class="sq-swipe-pill ${ctaBg}">
        <span>${ctaText}</span>
        ${slideNum < total ? ICONS.arrowRight : ''}
      </div>
    </div>
  `;
}

// SLIDE 1: Billboard Cover Hook (Cream)
const slide1 = `
  <section class="slide theme-cream">
    ${renderCornerDecos('cream')}
    <div class="sq-frame">
      ${renderSqHeader('EP.00 PREMIERE', 1, 7, 'bg-yellow')}

      <div class="sq-middle" style="gap: 22px;">
        <span class="memphis-label bg-pink" style="transform: rotate(-1.5deg); font-size: 16px;">
          ${ICONS.cassette}
          <span>NEW PODCAST // HELLO WORLD</span>
        </span>

        <h1 class="display-title title-cream" style="font-size: 62px; line-height: 0.98;">
          NOBODY HANDS YOU<br />
          A PLAYBOOK FOR<br />
          <span class="title-banner-pill bg-teal" style="margin-top: 8px; padding: 6px 20px;">MOVING ACROSS</span><br />
          3 COUNTRIES IN TECH.
        </h1>

        <div class="quote-card" style="border-left: 14px solid var(--pink); padding: 18px 24px;">
          <p style="font-size: 23px; font-weight: 700; line-height: 1.36; color: var(--ink);">
            India &rarr; Germany &rarr; Denmark. Real talk on European tech jobs, platform engineering &amp; practical AI.
          </p>
        </div>

        <div class="card bg-paper" style="padding: 16px 20px; display: flex; align-items: center; justify-content: space-between; gap: 18px;">
          <div style="display: flex; align-items: center; gap: 16px;">
            <img src="${portraitMain}" alt="Arun Jose" style="width: 96px; height: 96px; object-fit: cover; object-position: center 20%; border: 3.5px solid var(--ink); flex-shrink: 0;" />
            <div>
              <div style="font-family: var(--font-display); font-size: 25px; line-height: 1.1; color: var(--ink);">ARUN JOSE</div>
              <div style="font-family: var(--font-mono); font-size: 15px; font-weight: 700; color: #333; margin-top: 4px;">
                SWE @ SIEMENS ENERGY (DENMARK)
              </div>
              <div style="font-family: var(--font-mono); font-size: 14.5px; font-weight: 700; color: var(--blue); margin-top: 2px;">
                MSc WEB ENGINEERING // TU CHEMNITZ
              </div>
            </div>
          </div>
          <span class="memphis-label bg-yellow" style="font-size: 14.5px; padding: 8px 14px; box-shadow: 4px 4px 0px var(--ink); white-space: nowrap;">
            15 MIN EPISODE
          </span>
        </div>
      </div>

      ${renderSqFooter(1, 7, 'SWIPE FOR THE STORY', 'bg-yellow')}
    </div>
  </section>
`;

// SLIDE 2: Instant Relatable Payoff (Teal)
const slide2 = `
  <section class="slide theme-teal">
    ${renderCornerDecos('teal')}
    <div class="sq-frame">
      ${renderSqHeader('CULTURE SHOCK', 2, 7, 'bg-pink')}

      <div class="sq-middle" style="gap: 24px;">
        <span class="memphis-label bg-yellow" style="transform: rotate(1deg); font-size: 16px;">
          ${ICONS.bolt}
          <span>THE REALITY CHECK</span>
        </span>

        <h2 class="display-title title-teal" style="font-size: 54px; line-height: 1.0;">
          LOCKED STORES ON SUNDAY.<br />
          ONE 100% FINAL EXAM.
        </h2>

        <div class="insight-grid-2" style="gap: 22px;">
          <div class="insight-card" style="border-top: 12px solid #FF5793; padding: 24px 26px; gap: 12px;">
            <span class="tag bg-pink" style="width: fit-content; font-size: 14px;">01 // SUNDAY SHOCK</span>
            <div style="font-family: var(--font-display); font-size: 25px; line-height: 1.12; text-transform: uppercase; color: var(--ink);">
              EVERY STORE LOCKED TIGHT
            </div>
            <p style="font-size: 22px; font-weight: 600; line-height: 1.38; color: #1E1E1E;">
              Landing in Germany from bustling India and walking a silent Sunday street where literally nothing is open.
            </p>
          </div>

          <div class="insight-card" style="border-top: 12px solid #FFDE43; padding: 24px 26px; gap: 12px;">
            <span class="tag bg-yellow" style="width: fit-content; font-size: 14px;">02 // EXAM SHOCK</span>
            <div style="font-family: var(--font-display); font-size: 25px; line-height: 1.12; text-transform: uppercase; color: var(--ink);">
              ONE TEST = 100% GRADE
            </div>
            <p style="font-size: 22px; font-weight: 600; line-height: 1.38; color: #1E1E1E;">
              Zero attendance checks. Zero weekly homework points. Ninety minutes of writing decides your whole semester.
            </p>
          </div>
        </div>

        <div style="background: var(--ink); border: 4px solid var(--ink); box-shadow: 8px 8px 0px var(--yellow); padding: 20px 26px;">
          <p style="font-size: 22.5px; font-weight: 700; line-height: 1.38; color: #FFF7E8;">
            <span style="color: var(--yellow);">Highlight-reel podcasts</span> skip the messy middle. That&rsquo;s why I hit record.
          </p>
        </div>
      </div>

      ${renderSqFooter(2, 7, 'SWIPE FOR MY PATH', 'bg-paper')}
    </div>
  </section>
`;

// SLIDE 3: 3 Countries, 3 Operating Systems (Yellow)
const slide3 = `
  <section class="slide theme-yellow">
    ${renderCornerDecos('yellow')}
    <div class="sq-frame">
      ${renderSqHeader('MY 3-COUNTRY PATH', 3, 7, 'bg-teal')}

      <div class="sq-middle" style="gap: 20px;">
        <span class="memphis-label bg-pink" style="transform: rotate(-1.5deg); font-size: 16px;">
          ${ICONS.globe}
          <span>8 YEARS ACROSS BORDERS</span>
        </span>

        <h2 class="display-title title-yellow" style="font-size: 54px; line-height: 1.0;">
          3 COUNTRIES.<br />
          3 OPERATING SYSTEMS.
        </h2>

        <div class="timeline-stack" style="gap: 18px;">
          <div class="timeline-card" style="border-left: 16px solid #FF5793; padding: 20px 24px; align-items: center;">
            <div style="flex: 1;">
              <div style="font-family: var(--font-mono); font-size: 15.5px; font-weight: 700; color: var(--ink);">
                01 // INDIA (2018&ndash;2021)
              </div>
              <div style="font-family: var(--font-display); font-size: 24px; line-height: 1.15; margin-top: 4px; color: var(--ink);">
                SPEED &amp; INDUSTRIAL SCALE
              </div>
              <p style="font-size: 21px; font-weight: 600; line-height: 1.36; margin-top: 6px; color: #1E1E1E;">
                Learned strict enterprise rules, older systems &amp; teamwork across time zones.
              </p>
            </div>
            <span class="memphis-label bg-pink" style="font-size: 14px; padding: 8px 14px; white-space: nowrap; box-shadow: 4px 4px 0px var(--ink);">
              SIEMENS GAMESA
            </span>
          </div>

          <div class="timeline-card" style="border-left: 16px solid #38D8C4; padding: 20px 24px; align-items: center;">
            <div style="flex: 1;">
              <div style="font-family: var(--font-mono); font-size: 15.5px; font-weight: 700; color: var(--ink);">
                02 // GERMANY (2021&ndash;2026)
              </div>
              <div style="font-family: var(--font-display); font-size: 24px; line-height: 1.15; margin-top: 4px; color: var(--ink);">
                MSc + WORKING STUDENT
              </div>
              <p style="font-size: 21px; font-weight: 600; line-height: 1.36; margin-top: 6px; color: #1E1E1E;">
                TU Chemnitz Web Engineering, 20h/wk at Siemens AG &amp; Gamesa + Hybrid AI thesis.
              </p>
            </div>
            <span class="memphis-label bg-teal" style="font-size: 14px; padding: 8px 14px; white-space: nowrap; box-shadow: 4px 4px 0px var(--ink);">
              TU CHEMNITZ
            </span>
          </div>

          <div class="timeline-card" style="border-left: 16px solid #377AF5; padding: 20px 24px; align-items: center;">
            <div style="flex: 1;">
              <div style="font-family: var(--font-mono); font-size: 15.5px; font-weight: 700; color: var(--blue);">
                03 // DENMARK (2026&ndash;NOW)
              </div>
              <div style="font-family: var(--font-display); font-size: 24px; line-height: 1.15; margin-top: 4px; color: var(--ink);">
                FLAT TEAMS &amp; TRUST
              </div>
              <p style="font-size: 21px; font-weight: 600; line-height: 1.36; margin-top: 6px; color: #1E1E1E;">
                Zero ego about titles, clean automation, and shutting the laptop at 4 PM guilt-free.
              </p>
            </div>
            <span class="memphis-label bg-blue" style="color: #FFFFFF; font-size: 14px; padding: 8px 14px; white-space: nowrap; box-shadow: 4px 4px 0px var(--ink);">
              SIEMENS ENERGY
            </span>
          </div>
        </div>
      </div>

      ${renderSqFooter(3, 7, 'WHY THIS PODCAST?', 'bg-paper')}
    </div>
  </section>
`;

// SLIDE 4: Why Systems & Signals FM (Cream)
const slide4 = `
  <section class="slide theme-cream">
    ${renderCornerDecos('cream')}
    <div class="sq-frame">
      ${renderSqHeader('THE PHILOSOPHY', 4, 7, 'bg-yellow')}

      <div class="sq-middle" style="gap: 24px;">
        <span class="memphis-label bg-teal" style="transform: rotate(1deg); font-size: 16px;">
          ${ICONS.terminal}
          <span>WHY THIS SHOW EXISTS</span>
        </span>

        <h2 class="display-title title-cream" style="font-size: 56px; line-height: 1.0;">
          NO 3-HOUR FLUFF.<br />
          NO 30-SEC HACKS.
        </h2>

        <div class="insight-grid-2" style="gap: 22px;">
          <div class="os-window">
            <div class="window-bar bg-teal" style="padding: 11px 18px; font-size: 15px;">
              <div class="dots">
                <span class="dot bg-yellow"></span>
                <span class="dot bg-pink"></span>
                <span style="margin-left: 6px;">01 // SYSTEMS</span>
              </div>
              <span class="window-tag">BUILD</span>
            </div>
            <div style="padding: 24px; background: var(--paper);">
              <div style="font-family: var(--font-display); font-size: 26px; line-height: 1.12; color: var(--ink);">
                STEADY HABITS WIN
              </div>
              <p style="font-size: 22px; font-weight: 600; line-height: 1.4; color: #1E1E1E; margin-top: 12px;">
                Great software AND careers across countries run on calm repeatable systems&mdash;not midnight panic.
              </p>
            </div>
          </div>

          <div class="os-window">
            <div class="window-bar bg-pink" style="padding: 11px 18px; font-size: 15px;">
              <div class="dots">
                <span class="dot bg-yellow"></span>
                <span class="dot bg-teal"></span>
                <span style="margin-left: 6px;">02 // SIGNALS</span>
              </div>
              <span class="window-tag" style="background: var(--paper);">FOCUS</span>
            </div>
            <div style="padding: 24px; background: var(--paper);">
              <div style="font-family: var(--font-display); font-size: 26px; line-height: 1.12; color: var(--ink);">
                CUT OUT THE NOISE
              </div>
              <p style="font-size: 22px; font-weight: 600; line-height: 1.4; color: #1E1E1E; margin-top: 12px;">
                Skip loud rumors and noisy alerts. Zero in on the one honest clue that changes your week.
              </p>
            </div>
          </div>
        </div>

        <div style="background: var(--ink); border: 4px solid var(--ink); box-shadow: 7px 7px 0px var(--pink); padding: 18px 24px; font-family: var(--font-mono); font-size: 18px; font-weight: 700; color: var(--yellow); text-align: center;">
          15&ndash;22 MIN EPISODES &bull; MADE FOR ONE COFFEE WALK OR TRAIN RIDE
        </div>
      </div>

      ${renderSqFooter(4, 7, 'SEE THE 3 TOPICS', 'bg-yellow')}
    </div>
  </section>
`;

// SLIDE 5: 3 Core Show Topics (Teal)
const slide5 = `
  <section class="slide theme-teal">
    ${renderCornerDecos('teal')}
    <div class="sq-frame">
      ${renderSqHeader('CORE SHOW PILLARS', 5, 7, 'bg-yellow')}

      <div class="sq-middle" style="gap: 20px;">
        <span class="memphis-label bg-yellow" style="transform: rotate(-1deg); font-size: 16px;">
          ${ICONS.graph}
          <span>INSIDE EVERY EPISODE</span>
        </span>

        <h2 class="display-title title-teal" style="font-size: 56px; line-height: 1.0;">
          3 TOPICS WE<br />
          BREAK DOWN
        </h2>

        <div class="timeline-stack" style="gap: 18px;">
          <div class="timeline-card" style="border-left: 16px solid #FF5793; padding: 20px 24px;">
            <div style="flex: 1;">
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px;">
                <span style="font-family: var(--font-display); font-size: 24px; color: var(--ink);">01 // REAL EU TECH CAREERS</span>
                <span class="tag bg-pink" style="font-size: 13.5px;">EXPAT REALITY</span>
              </div>
              <p style="font-size: 21.5px; font-weight: 600; line-height: 1.36; margin-top: 8px; color: #1E1E1E;">
                Resume mistakes that got ignored, working-student prep, plus real Danish pay &amp; taxes.
              </p>
            </div>
          </div>

          <div class="timeline-card" style="border-left: 16px solid #FFDE43; padding: 20px 24px;">
            <div style="flex: 1;">
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px;">
                <span style="font-family: var(--font-display); font-size: 24px; color: var(--ink);">02 // PLATFORM &amp; OBSERVABILITY</span>
                <span class="tag bg-yellow" style="font-size: 13.5px;">RULE OF THREE</span>
              </div>
              <p style="font-size: 21.5px; font-weight: 600; line-height: 1.36; margin-top: 8px; color: #1E1E1E;">
                Logs (what happened) &bull; Metrics (stress) &bull; Traces (exact break) &mdash; and cutting boring work.
              </p>
            </div>
          </div>

          <div class="timeline-card" style="border-left: 16px solid #377AF5; padding: 20px 24px;">
            <div style="flex: 1;">
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px;">
                <span style="font-family: var(--font-display); font-size: 24px; color: var(--ink);">03 // PRACTICAL AI &amp; GRAPHS</span>
                <span class="tag bg-blue" style="font-size: 13.5px;">NO WEIRD JARGON</span>
              </div>
              <p style="font-size: 21.5px; font-weight: 600; line-height: 1.36; margin-top: 8px; color: #1E1E1E;">
                Why random text chunking breaks links&mdash;and how Knowledge Graphs &amp; AST code graphs fix it.
              </p>
            </div>
          </div>
        </div>
      </div>

      ${renderSqFooter(5, 7, 'SEASON 01 ROADMAP', 'bg-paper')}
    </div>
  </section>
`;

// SLIDE 6: Season 1 Roadmap (Yellow)
const slide6 = `
  <section class="slide theme-yellow">
    ${renderCornerDecos('yellow')}
    <div class="sq-frame">
      ${renderSqHeader('SEASON 01 LINEUP', 6, 7, 'bg-pink')}

      <div class="sq-middle" style="gap: 18px;">
        <div style="display: flex; align-items: flex-end; justify-content: space-between; gap: 12px;">
          <div>
            <span class="memphis-label bg-pink" style="transform: rotate(-1deg); font-size: 15.5px;">
              ${ICONS.play}
              <span>QUEUED NEXT</span>
            </span>
            <h2 class="display-title title-yellow" style="font-size: 50px; line-height: 0.98; margin-top: 10px;">
              WHAT&rsquo;S DROPPING<br />
              IN SEASON 01
            </h2>
          </div>
        </div>

        <div class="os-window">
          <div class="window-bar bg-blue" style="padding: 10px 18px; font-size: 14.5px; color: #FFFFFF;">
            <div class="dots">
              <span class="dot bg-yellow"></span>
              <span class="dot bg-pink"></span>
              <span class="dot bg-teal"></span>
              <span style="margin-left: 8px;">SIDE_A // SEASON_01_TRACKLIST.SYS</span>
            </div>
            <span class="window-tag">EP 01&ndash;05</span>
          </div>
          <div style="padding: 16px 20px; background: var(--bg); display: flex; flex-direction: column; gap: 11px;">
            ${[
              { num: 'EP.01', bg: 'bg-teal', text: 'Studying MSc Web Engineering at TU Chemnitz' },
              { num: 'EP.02', bg: 'bg-yellow', text: 'Landing a Working Student Job at Siemens Germany' },
              { num: 'EP.03', bg: 'bg-pink', text: 'Moving from Germany to Denmark as an Engineer' },
              { num: 'EP.04', bg: 'bg-teal', text: 'Danish Salary, Taxes & Real Cost of Living' },
              { num: 'EP.05', bg: 'bg-yellow', text: 'Mistakes I Made Applying to European Tech Jobs' }
            ]
              .map(
                (ep) => `
              <div style="background: var(--paper); border: 3px solid var(--ink); box-shadow: 4px 4px 0px var(--ink); padding: 11px 16px; display: flex; align-items: center; gap: 14px;">
                <span class="${ep.bg}" style="font-family: var(--font-mono); font-size: 15px; font-weight: 700; padding: 4px 10px; border: 2.5px solid var(--ink); color: var(--ink); flex-shrink: 0;">
                  ${ep.num}
                </span>
                <span style="font-size: 20.5px; font-weight: 700; line-height: 1.22; color: var(--ink);">
                  ${ep.text}
                </span>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        <div style="background: var(--ink); border: 4px solid var(--ink); box-shadow: 6px 6px 0px var(--teal); padding: 14px 20px; font-family: var(--font-mono); font-size: 15.5px; font-weight: 700; color: var(--yellow); text-align: center;">
          PLUS TECH DEEP-DIVES: EP.06 OBSERVABILITY &bull; EP.07 TOIL &bull; EP.10 GRAPHRAG &bull; EP.13 AST
        </div>
      </div>

      ${renderSqFooter(6, 7, '3 PROMISES + LISTEN', 'bg-paper')}
    </div>
  </section>
`;

// SLIDE 7: 3 Promises & Listen CTA (Pink)
const slide7 = `
  <section class="slide theme-pink">
    ${renderCornerDecos('pink')}
    <div class="sq-frame">
      ${renderSqHeader('EP.00 // HELLO WORLD', 7, 7, 'bg-yellow')}

      <div class="sq-middle" style="gap: 18px;">
        <span class="memphis-label bg-yellow" style="transform: rotate(-1.5deg); font-size: 16px;">
          ${ICONS.check}
          <span>MY DEAL WITH YOU</span>
        </span>

        <h2 class="display-title sq-title-pink" style="font-size: 52px; line-height: 0.98;">
          3 PROMISES TO<br />
          EVERY LISTENER
        </h2>

        <div class="timeline-stack" style="gap: 12px;">
          ${[
            { num: '01', bg: 'bg-teal', text: 'Zero gatekeeping & zero fake social-media hype.' },
            { num: '02', bg: 'bg-yellow', text: 'Short 15\u201322 min clock \u2014 straight to what helps.' },
            { num: '03', bg: 'bg-paper', text: 'One real takeaway you can test that very same week.' }
          ]
            .map(
              (p) => `
            <div style="background: var(--paper); border: 3.5px solid var(--ink); box-shadow: 5px 5px 0px var(--ink); padding: 13px 18px; display: flex; align-items: center; gap: 14px;">
              <span class="${p.bg}" style="font-family: var(--font-mono); font-size: 16px; font-weight: 700; padding: 5px 11px; border: 2.5px solid var(--ink); color: var(--ink); flex-shrink: 0;">
                ${p.num}
              </span>
              <span style="font-size: 21px; font-weight: 700; line-height: 1.25; color: var(--ink);">
                ${p.text}
              </span>
            </div>
          `
            )
            .join('')}
        </div>

        <div class="cta-panel" style="padding: 20px 22px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 18px;">
            <div style="flex: 1;">
              <div style="font-family: var(--font-display); font-size: 28px; line-height: 1.08; color: var(--ink);">
                LISTEN TO EP.00 NOW
              </div>
              <p style="font-size: 19.5px; font-weight: 700; line-height: 1.32; color: var(--ink); margin-top: 6px;">
                Got a question for Season 1? DM me on LinkedIn and I&rsquo;ll cover it in an episode!
              </p>
              <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px;">
                <span class="tag bg-paper" style="font-size: 14px; padding: 6px 12px;">${ICONS.globe} iamarunjose.github.io/portfolio/media</span>
                <span class="tag bg-teal" style="font-size: 14px; padding: 6px 12px;">${ICONS.linkedin} /in/iamarunjose</span>
              </div>
            </div>
            <img src="${portraitSmile}" alt="Arun Jose" style="width: 112px; height: 124px; object-fit: cover; object-position: center 20%; border: 4px solid var(--ink); box-shadow: 5px 5px 0px var(--ink); flex-shrink: 0;" />
          </div>
        </div>
      </div>

      ${renderSqFooter(7, 7, 'LINK IN FIRST COMMENT \u2193', 'bg-yellow', true)}
    </div>
  </section>
`;

renderCarouselBundle({
  outDir: path.resolve('public/podcast-carousels/episode-00'),
  pdfName: 'Arun_Jose_Episode_00_Systems_And_Signals_Square.pdf',
  title: 'EP.00 // Systems & Signals FM — 1:1 LinkedIn Carousel',
  slidesHtml: [slide1, slide2, slide3, slide4, slide5, slide6, slide7],
  artifactPrefix: 'episode-00',
  copyPdfToArtifacts: true,
  width: 1080,
  height: 1080,
  extraCss
});

