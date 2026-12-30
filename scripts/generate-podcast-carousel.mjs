import path from 'node:path';
import {
  ICONS,
  loadPortraitDataUri,
  renderCornerDecos,
  renderPortraitWindow,
  renderCassetteTapeSvg,
  renderAudioWaveformBar,
  renderClosingCta,
  renderCarouselBundle
} from './lib/memphis-pdf-kit.mjs';

const outDir = path.resolve('public/podcast-linkedin-carousel');
const portraitClassic = loadPortraitDataUri('arun-portrait-memphis.jpg');
const portraitSmile = loadPortraitDataUri('arun-portrait-memphis-smile.jpg');
const portraitSunglasses = loadPortraitDataUri('arun-portrait-memphis-sunglasses.jpg');

const slide1 = `
<section class="slide theme-cream">
  <div class="top-bar">
    <span class="top-bar-left">${ICONS.cassette}<span>FM.86 // SYSTEMS &amp; SIGNALS PODCAST</span></span>
    <span class="top-bar-badge bg-pink" style="color: var(--ink);">SERIES 01 // 5-PART GUIDE</span>
  </div>

  ${renderCornerDecos('cream')}

  <div class="page-content">
    <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px;">
      <div style="display: flex; align-items: center; gap: 14px;">
        <div style="width: 58px; height: 58px; background: var(--yellow); border: 4px solid var(--ink); box-shadow: 5px 5px 0px var(--pink); display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 900; font-size: 28px;">
          AJ
        </div>
        <div>
          <div style="font-family: var(--font-display); font-weight: 900; font-size: 22px; text-transform: uppercase;">ARUN JOSE</div>
          <div style="font-family: var(--font-mono); font-weight: 700; font-size: 13.5px; color: #333;">SOFTWARE ENGINEER @ SIEMENS ENERGY (DENMARK)</div>
        </div>
      </div>
      <div style="display: flex; gap: 10px;">
        <span class="memphis-label bg-yellow" style="font-size: 13px; padding: 5px 12px; transform: rotate(-2deg);">
          ${ICONS.mic} <span>5-EPISODE SERIES</span>
        </span>
        <span class="memphis-label bg-teal" style="font-size: 13px; padding: 5px 12px; transform: rotate(1.5deg);">CAREER LOG</span>
      </div>
    </div>

    <div>
      <h1 class="display-title title-cream" style="font-size: 58px; margin-bottom: 10px;">
        FROM INDIA TO<br />
        GERMANY &amp; DENMARK:<br />
        <span class="title-banner-pill bg-teal">AN ENGINEER’S REALITY</span>
      </h1>
      <div class="quote-card" style="margin-top: 16px; border-left: 12px solid var(--pink); padding: 18px 24px;">
        <p style="font-size: 20px; font-weight: 700; line-height: 1.38; color: var(--ink);">
          Studying MSc Web Engineering at TU Chemnitz, landing a working student role at Siemens Germany, and thriving as a software engineer in Denmark.
        </p>
      </div>
    </div>

    <div class="os-window">
      <div class="window-bar bg-blue">
        <div class="dots">
          <span class="dot bg-yellow"></span>
          <span class="dot bg-pink"></span>
          <span class="dot bg-teal"></span>
          <span style="margin-left: 8px;">TAPE_BOX // SERIES_01_EPISODE_INDEX.SYS</span>
        </div>
        <span class="window-tag">5 EPISODES</span>
      </div>
      <div style="padding: 18px 20px; background: var(--bg); display: grid; grid-template-columns: 265px 1fr; gap: 18px; align-items: stretch;">
        ${renderPortraitWindow(portraitClassic, 'HOST.BMP', 'ARUN JOSE // HOST', 'var(--pink)')}
        <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 10px;">
          ${renderCassetteTapeSvg('TAPE 01 // STEREO CrO2', '5-PART CAREER LOG')}
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-family: var(--font-mono); font-size: 12.5px; font-weight: 700;">
            <div style="background: var(--paper); padding: 8px 10px; border: 2.5px solid var(--ink); border-left: 6px solid #FF5793;">01 // TU CHEMNITZ &amp; CULTURE</div>
            <div style="background: var(--paper); padding: 8px 10px; border: 2.5px solid var(--ink); border-left: 6px solid #38D8C4;">02 // WERKSTUDENT @ SIEMENS</div>
            <div style="background: var(--paper); padding: 8px 10px; border: 2.5px solid var(--ink); border-left: 6px solid #FFDE43;">03 // DE ➔ DK WORK CULTURE</div>
            <div style="background: var(--paper); padding: 8px 10px; border: 2.5px solid var(--ink); border-left: 6px solid #377AF5;">04 // DK SALARY &amp; TAXES</div>
            <div style="grid-column: span 2; background: var(--yellow); padding: 8px 12px; border: 2.5px solid var(--ink); border-left: 6px solid #171717;">
              05 // THE MISTAKES I MADE APPLYING TO EU TECH JOBS (+ 4-YEAR ADVICE)
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="card bg-pink" style="padding: 16px 26px; display: flex; align-items: center; justify-content: space-between;">
      <span style="font-family: var(--font-display); font-weight: 900; font-size: 20px; text-transform: uppercase;">
        1980s MEMPHIS SERIES // COMPLETE 5-EPISODE OVERVIEW
      </span>
      <span style="display: inline-flex; align-items: center; gap: 8px; background: var(--yellow); border: 3px solid var(--ink); padding: 6px 16px; font-family: var(--font-mono); font-weight: 700; font-size: 14px; box-shadow: 4px 4px 0px var(--ink);">
        <span>SWIPE FOR EPISODES</span> ${ICONS.arrowRight}
      </span>
    </div>
  </div>

  <div class="bottom-bar bottom-yellow">
    <span>SYS.86 // ARUN JOSE • SYSTEMS &amp; SIGNALS FM</span>
    <span>[01 / 06]</span>
  </div>
</section>
`;

const slide2 = `
<section class="slide theme-teal">
  <div class="top-bar">
    <span class="top-bar-left">${ICONS.globe}<span>EPISODE 01 // AUDIO ESSAY</span></span>
    <span class="top-bar-badge bg-yellow" style="color: var(--ink);">STUDY IN GERMANY</span>
  </div>

  ${renderCornerDecos('teal')}

  <div class="page-content">
    <div>
      <span class="memphis-label bg-yellow" style="transform: rotate(-1.5deg);">EPISODE 01 // TU CHEMNITZ LOG</span>
      <h2 class="display-title title-teal" style="font-size: 46px; margin-top: 12px;">
        FROM INDIA TO GERMANY:<br />
        <span class="title-banner-pill bg-paper">MSc WEB ENGINEERING</span>
      </h2>
      <p style="font-size: 18px; font-weight: 700; margin-top: 10px; color: var(--ink);">
        Expectations vs. reality moving to Saxony: administrative setup, 100% exams, and everyday German.
      </p>
    </div>

    <div class="kpi-strip">
      <div class="kpi-card">
        <div class="kpi-value">WKS 1–3</div>
        <div class="kpi-label">Anmeldung &amp; Visa</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-value">100%</div>
        <div class="kpi-label">Single Final Exams</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-value">B1 DE</div>
        <div class="kpi-label">Daily Life Unlock</div>
      </div>
    </div>

    <div class="timeline-stack">
      <div class="timeline-card" style="border-left: 14px solid #FF5793;">
        <div style="flex: 1;">
          <div style="font-family: var(--font-mono); font-size: 13px; font-weight: 700; color: var(--blue);">01 // ARRIVAL &amp; SAXONY RHYTHM</div>
          <div style="font-family: var(--font-display); font-weight: 900; font-size: 21px; text-transform: uppercase; margin-top: 3px;">Culture Shock, Paperwork &amp; Silent Sundays</div>
          <p style="font-size: 15.5px; line-height: 1.42; margin-top: 6px; color: #222;">Mastering Anmeldung registration, health insurance, blocked accounts, and quiet Ruhezeit evenings while building an international peer community.</p>
        </div>
        <span class="memphis-label bg-pink" style="font-size: 12.5px; padding: 5px 12px; white-space: nowrap;">ARRIVAL</span>
      </div>

      <div class="timeline-card" style="border-left: 14px solid #FFDE43;">
        <div style="flex: 1;">
          <div style="font-family: var(--font-mono); font-size: 13px; font-weight: 700; color: var(--blue);">02 // ACADEMIC SELF-RELIANCE</div>
          <div style="font-family: var(--font-display); font-weight: 900; font-size: 21px; text-transform: uppercase; margin-top: 3px;">Publication-Grade Theses &amp; Single-Shot Finals</div>
          <p style="font-size: 15.5px; line-height: 1.42; margin-top: 6px; color: #222;">No mandatory attendance tracking—courses test deep understanding through single end-of-term written exams and seminar colloquiums.</p>
        </div>
        <span class="memphis-label bg-yellow" style="font-size: 12.5px; padding: 5px 12px; white-space: nowrap;">ACADEMICS</span>
      </div>

      <div class="timeline-card" style="border-left: 14px solid #377AF5;">
        <div style="flex: 1;">
          <div style="font-family: var(--font-mono); font-size: 13px; font-weight: 700; color: var(--blue);">03 // LANGUAGE REALITY</div>
          <div style="font-family: var(--font-display); font-weight: 900; font-size: 21px; text-transform: uppercase; margin-top: 3px;">English Classroom vs. Everyday German Outside</div>
          <p style="font-size: 15.5px; line-height: 1.42; margin-top: 6px; color: #222;">Lectures run in English, yet clinics, groceries, and student contracts favor German—investing in B1 conversational German transforms daily life.</p>
        </div>
        <span class="memphis-label bg-teal" style="font-size: 12.5px; padding: 5px 12px; white-space: nowrap;">B1 TARGET</span>
      </div>
    </div>

    <div class="quote-card" style="border-left: 12px solid var(--ink);">
      <div style="font-family: var(--font-mono); font-size: 12.5px; font-weight: 700; color: var(--blue);">// EPISODE 01 KEY TAKEAWAY:</div>
      <div style="font-size: 17.5px; font-weight: 700; margin-top: 4px; line-height: 1.38;">
        “Germany teaches total academic independence: you own your study plan, research rigor, and career momentum from day one.”
      </div>
    </div>
  </div>

  <div class="bottom-bar bottom-yellow">
    <span>EPISODE 01: TU CHEMNITZ &amp; CULTURE</span>
    <span>[02 / 06]</span>
  </div>
</section>
`;

const slide3 = `
<section class="slide theme-yellow">
  <div class="top-bar">
    <span class="top-bar-left">${ICONS.bolt}<span>EPISODE 02 // WORKING STUDENT LOG</span></span>
    <span class="top-bar-badge bg-pink" style="color: var(--ink);">CAREER PLAYBOOK</span>
  </div>

  ${renderCornerDecos('yellow')}

  <div class="page-content">
    <div>
      <span class="memphis-label bg-paper" style="transform: rotate(1deg);">EPISODE 02 // SIEMENS GERMANY</span>
      <h2 class="display-title title-yellow" style="font-size: 46px; margin-top: 12px;">
        LANDING A WORKING STUDENT<br />
        <span class="title-banner-pill bg-pink">ROLE AT SIEMENS</span>
      </h2>
      <p style="font-size: 18px; font-weight: 700; margin-top: 10px; color: var(--ink);">
        Breaking into German enterprise engineering while managing 20 hours/week alongside graduate studies.
      </p>
    </div>

    <div class="os-window">
      <div class="window-bar bg-blue">
        <div class="dots"><span class="dot bg-yellow"></span><span class="dot bg-pink"></span><span class="dot bg-teal"></span><span style="margin-left:8px;">CONVERSION_FUNNEL.LOG</span></div>
        <span class="window-tag">20H/WK</span>
      </div>
      <div style="padding: 16px 20px; background: var(--paper); display: grid; grid-template-columns: 1fr 1fr; gap: 16px; font-family: var(--font-mono); font-size: 13.5px; font-weight: 700;">
        <div style="background: var(--bg); border: 3px solid var(--ink); padding: 12px 14px; border-left: 8px solid #FF5793;">
          PORTAL NOISE: 200 Generic Clicks -&gt; ~1% Callbacks
        </div>
        <div style="background: var(--teal); border: 3px solid var(--ink); padding: 12px 14px; border-left: 8px solid #171717;">
          SURGICAL STRATEGY: 5 Tailored Apps + Lead Outreach -&gt; Offers
        </div>
      </div>
    </div>

    <div class="timeline-stack">
      <div class="timeline-card" style="border-left: 14px solid #377AF5;">
        <div style="flex: 1;">
          <div style="font-family: var(--font-mono); font-size: 13px; font-weight: 700; color: var(--blue);">01 // EUROPEAN CV PRECISION</div>
          <div style="font-family: var(--font-display); font-weight: 900; font-size: 21px; text-transform: uppercase; margin-top: 3px;">1-Page Engineering CV Focused on Production Stacks</div>
          <p style="font-size: 15.5px; line-height: 1.42; margin-top: 6px; color: #222;">Showcase CI/CD, observability, container tooling, and verifiable GitHub projects rather than multi-page academic prose.</p>
        </div>
        <span class="memphis-label bg-teal" style="font-size: 12.5px; padding: 5px 12px; white-space: nowrap;">RESUME</span>
      </div>

      <div class="timeline-card" style="border-left: 14px solid #38D8C4;">
        <div style="flex: 1;">
          <div style="font-family: var(--font-mono); font-size: 13px; font-weight: 700; color: var(--blue);">02 // PRAGMATIC INTERVIEWS</div>
          <div style="font-family: var(--font-display); font-weight: 900; font-size: 21px; text-transform: uppercase; margin-top: 3px;">Pipeline Debugging &amp; Architecture Over Trick Puzzles</div>
          <p style="font-size: 15.5px; line-height: 1.42; margin-top: 6px; color: #222;">Interviews evaluated real system troubleshooting, reliability discipline, and clean collaborative engineering thinking.</p>
        </div>
        <span class="memphis-label bg-paper" style="font-size: 12.5px; padding: 5px 12px; white-space: nowrap;">INTERVIEW</span>
      </div>

      <div class="timeline-card" style="border-left: 14px solid #FF5793;">
        <div style="flex: 1;">
          <div style="font-family: var(--font-mono); font-size: 13px; font-weight: 700; color: var(--blue);">03 // 20H/WK TIME GUARDRAILS</div>
          <div style="font-family: var(--font-display); font-weight: 900; font-size: 21px; text-transform: uppercase; margin-top: 3px;">Strict Sprint-Day Blocking + MSc Thesis Alignment</div>
          <p style="font-size: 15.5px; line-height: 1.42; margin-top: 6px; color: #222;">Separating Mon–Wed study from Thu–Fri Siemens engineering turns enterprise domain challenges directly into research inspiration.</p>
        </div>
        <span class="memphis-label bg-pink" style="font-size: 12.5px; padding: 5px 12px; white-space: nowrap;">BALANCE</span>
      </div>
    </div>

    <div class="quote-card" style="border-left: 12px solid var(--pink);">
      <div style="font-family: var(--font-mono); font-size: 12.5px; font-weight: 700; color: var(--ink);">// EPISODE 02 KEY TAKEAWAY:</div>
      <div style="font-size: 17.5px; font-weight: 700; margin-top: 4px; line-height: 1.38;">
        “Werkstudent roles are Germany’s best bridge to full-time tech: you graduate with real European production experience.”
      </div>
    </div>
  </div>

  <div class="bottom-bar bottom-paper">
    <span>EPISODE 02: WORKING STUDENT AT SIEMENS</span>
    <span>[03 / 06]</span>
  </div>
</section>
`;

const slide4 = `
<section class="slide theme-cream">
  <div class="top-bar">
    <span class="top-bar-left">${ICONS.graph}<span>EPISODE 03 // CULTURE SHIFT</span></span>
    <span class="top-bar-badge bg-teal" style="color: var(--ink);">DANISH WORKPLACE</span>
  </div>

  ${renderCornerDecos('cream')}

  <div class="page-content">
    <div>
      <span class="memphis-label bg-pink" style="transform: rotate(-1.5deg);">EPISODE 03 // GERMANY ➔ DENMARK</span>
      <h2 class="display-title title-cream" style="font-size: 46px; margin-top: 12px;">
        GERMANY TO DENMARK:<br />
        <span class="title-banner-pill bg-teal">NORDIC CULTURE SHIFT</span>
      </h2>
      <p style="font-size: 18px; font-weight: 700; margin-top: 10px; color: var(--ink);">
        Moving from German structured precision to hyper-flat hierarchy and high-trust engineering at Siemens Energy.
      </p>
    </div>

    <div class="kpi-strip">
      <div class="kpi-card">
        <div class="kpi-value">37 HRS</div>
        <div class="kpi-label">Protected Work Week</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-value">16:00</div>
        <div class="kpi-label">Normal Office Exit</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-value">FLAT</div>
        <div class="kpi-label">First-Name VPs</div>
      </div>
    </div>

    <div class="insight-grid-3">
      <div class="insight-card" style="border-top: 10px solid #38D8C4;">
        <span class="tag bg-teal" style="width: fit-content;">01 // FLATNESS</span>
        <div style="font-family: var(--font-display); font-size: 19px; text-transform: uppercase;">Zero Title Ego</div>
        <p style="font-size: 15.5px; line-height: 1.44; color: #222;">Junior engineers openly debate architectures with senior architects and address VPs by first name from Day 1.</p>
      </div>
      <div class="insight-card" style="border-top: 10px solid #FFDE43;">
        <span class="tag bg-yellow" style="width: fit-content;">02 // 37H BALANCE</span>
        <div style="font-family: var(--font-display); font-size: 19px; text-transform: uppercase;">Protected Evenings</div>
        <p style="font-size: 15.5px; line-height: 1.44; color: #222;">Leaving by 16:00 is culturally expected. Chronic overtime signals weak estimation rather than extra dedication.</p>
      </div>
      <div class="insight-card" style="border-top: 10px solid #FF5793;">
        <span class="tag bg-pink" style="width: fit-content;">03 // AUTONOMY</span>
        <div style="font-family: var(--font-display); font-size: 19px; text-transform: uppercase;">Trust Over Tracking</div>
        <p style="font-size: 15.5px; line-height: 1.44; color: #222;">Leaders set strategic direction and trust engineers with full architectural ownership and blameless post-mortems.</p>
      </div>
    </div>

    <div class="quote-card" style="border-left: 12px solid var(--teal);">
      <div style="font-family: var(--font-mono); font-size: 12.5px; font-weight: 700; color: var(--blue);">// EPISODE 03 KEY TAKEAWAY:</div>
      <div style="font-size: 17.5px; font-weight: 700; margin-top: 4px; line-height: 1.38;">
        “In Denmark, autonomy is not a senior perk—it is the baseline expectation on Day 1. High trust demands high accountability.”
      </div>
    </div>
  </div>

  <div class="bottom-bar bottom-yellow">
    <span>EPISODE 03: GERMANY TO DENMARK CULTURE</span>
    <span>[04 / 06]</span>
  </div>
</section>
`;

const slide5 = `
<section class="slide theme-teal">
  <div class="top-bar">
    <span class="top-bar-left">${ICONS.bolt}<span>EPISODE 04 // FINANCIAL REALITY</span></span>
    <span class="top-bar-badge bg-yellow" style="color: var(--ink);">SALARY &amp; TAXES</span>
  </div>

  ${renderCornerDecos('teal')}

  <div class="page-content">
    <div>
      <span class="memphis-label bg-yellow" style="transform: rotate(1deg);">EPISODE 04 // DENMARK MONEY LOG</span>
      <h2 class="display-title title-teal" style="font-size: 46px; margin-top: 12px;">
        SALARY &amp; TAXES IN DENMARK:<br />
        <span class="title-banner-pill bg-yellow">HONEST EXPAT BREAKDOWN</span>
      </h2>
      <p style="font-size: 18px; font-weight: 700; margin-top: 10px; color: var(--ink);">
        Cutting through internet tax myths: deductions, employer pensions, universal safety nets, and real savings.
      </p>
    </div>

    <div class="kpi-strip">
      <div class="kpi-card">
        <div class="kpi-value">8% AM</div>
        <div class="kpi-label">Flat Labor Deduction</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-value">~39%</div>
        <div class="kpi-label">Typical Effective Tax</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-value">+8–10%</div>
        <div class="kpi-label">Employer Pension Match</div>
      </div>
    </div>

    <div class="timeline-stack">
      <div class="timeline-card" style="border-left: 14px solid #FF5793;">
        <div style="flex: 1;">
          <div style="font-family: var(--font-mono); font-size: 13px; font-weight: 700; color: var(--blue);">01 // EFFECTIVE TAX REALITY</div>
          <div style="font-family: var(--font-display); font-weight: 900; font-size: 21px; text-transform: uppercase; margin-top: 3px;">Fradrag Deductions Bring Tax Down to ~37–41%</div>
          <p style="font-size: 15.5px; line-height: 1.42; margin-top: 6px; color: #222;">Tax-free personal allowances (Personfradrag) and commute credits prevent flat 50% headlines from hitting normal engineering pay.</p>
        </div>
        <span class="memphis-label bg-pink" style="font-size: 12.5px; padding: 5px 12px; white-space: nowrap;">TAX MATH</span>
      </div>

      <div class="timeline-card" style="border-left: 14px solid #377AF5;">
        <div style="flex: 1;">
          <div style="font-family: var(--font-mono); font-size: 13px; font-weight: 700; color: var(--blue);">02 // WHAT TAXES REPLACE</div>
          <div style="font-family: var(--font-display); font-weight: 900; font-size: 21px; text-transform: uppercase; margin-top: 3px;">Zero Medical Copays, Subsidized Childcare &amp; A-Kasse</div>
          <p style="font-size: 15.5px; line-height: 1.42; margin-top: 6px; color: #222;">Your tax bill replaces massive private health insurance, childcare, and university costs while employers match 8%–10% pension.</p>
        </div>
        <span class="memphis-label bg-paper" style="font-size: 12.5px; padding: 5px 12px; white-space: nowrap;">SAFETY NET</span>
      </div>

      <div class="timeline-card" style="border-left: 14px solid #FFDE43;">
        <div style="flex: 1;">
          <div style="font-family: var(--font-mono); font-size: 13px; font-weight: 700; color: var(--blue);">03 // SAVING SMART</div>
          <div style="font-family: var(--font-display); font-weight: 900; font-size: 21px; text-transform: uppercase; margin-top: 3px;">Regional Rent + Public Transit = Strong Monthly Savings</div>
          <p style="font-size: 15.5px; line-height: 1.42; margin-top: 6px; color: #222;">Skipping high car taxes and living outside central Copenhagen allows comfortable savings even with Nordic living costs.</p>
        </div>
        <span class="memphis-label bg-yellow" style="font-size: 12.5px; padding: 5px 12px; white-space: nowrap;">BUDGET</span>
      </div>
    </div>

    <div class="quote-card" style="border-left: 12px solid var(--ink);">
      <div style="font-family: var(--font-mono); font-size: 12.5px; font-weight: 700; color: var(--blue);">// EPISODE 04 KEY TAKEAWAY:</div>
      <div style="font-size: 17.5px; font-weight: 700; margin-top: 4px; line-height: 1.38;">
        “Denmark trades raw flash consumption for peerless financial calm, clean infrastructure, and true work-life harmony.”
      </div>
    </div>
  </div>

  <div class="bottom-bar bottom-yellow">
    <span>EPISODE 04: SALARY &amp; TAXES IN DENMARK</span>
    <span>[05 / 06]</span>
  </div>
</section>
`;

const slide6 = `
<section class="slide theme-pink">
  <div class="top-bar">
    <span class="top-bar-left">${ICONS.check}<span>EPISODE 05 // RETROSPECTIVE &amp; CONNECT</span></span>
    <span class="top-bar-badge bg-yellow" style="color: var(--ink);">4-YEAR ADVICE</span>
  </div>

  ${renderCornerDecos('pink')}

  <div class="page-content">
    <div>
      <span class="memphis-label bg-yellow" style="transform: rotate(-1.5deg);">EPISODE 05 // RETROSPECTIVE</span>
      <h2 class="display-title title-pink" style="font-size: 48px; margin-top: 12px;">
        MISTAKES APPLYING TO<br />EU TECH JOBS
      </h2>
      <div class="card bg-paper" style="margin-top: 10px; padding: 10px 16px; border-width: 3px; box-shadow: 4px 4px 0px var(--ink); width: fit-content;">
        <p style="font-size: 16px; font-weight: 700; color: var(--ink);">
          What failed early on—and 4 strategic shifts I wish I knew 4 years ago:
        </p>
      </div>
    </div>

    <div class="os-window">
      <div class="window-bar bg-teal">
        <div class="dots"><span class="dot bg-yellow"></span><span class="dot bg-pink"></span><span class="dot bg-paper"></span><span style="margin-left:8px;">CAREER_PLAYBOOK.EXE</span></div>
        <span class="window-tag">4 FIXES</span>
      </div>
      <div style="padding: 18px; background: var(--bg); display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
        <div style="background: var(--paper); border: 3px solid var(--ink); box-shadow: 4px 4px 0px var(--ink); padding: 14px 16px;">
          <span class="tag bg-pink" style="margin-bottom: 6px;">FIX 01 // PRECISION</span>
          <div style="font-family: var(--font-display); font-size: 16.5px; text-transform: uppercase;">5 Surgical Apps &gt; 200 Portals</div>
          <p style="font-size: 14.5px; line-height: 1.4; color: #222; margin-top: 4px;">Tailor every resume bullet directly to the engineering team’s reliability and stack requirements.</p>
        </div>
        <div style="background: var(--paper); border: 3px solid var(--ink); box-shadow: 4px 4px 0px var(--ink); padding: 14px 16px;">
          <span class="tag bg-teal" style="margin-bottom: 6px;">FIX 02 // TIMING</span>
          <div style="font-family: var(--font-display); font-size: 16.5px; text-transform: uppercase;">Network in Semester 1</div>
          <p style="font-size: 14.5px; line-height: 1.4; color: #222; margin-top: 4px;">Start 15-minute coffee chats before visa expiry pressure ever enters the equation.</p>
        </div>
        <div style="background: var(--paper); border: 3px solid var(--ink); box-shadow: 4px 4px 0px var(--ink); padding: 14px 16px;">
          <span class="tag bg-yellow" style="margin-bottom: 6px;">FIX 03 // RELIABILITY</span>
          <div style="font-family: var(--font-display); font-size: 16.5px; text-transform: uppercase;">Prioritize Ops &amp; Testing</div>
          <p style="font-size: 14.5px; line-height: 1.4; color: #222; margin-top: 4px;">Show CI/CD discipline, automated tests, and monitoring alongside coding syntax fluency.</p>
        </div>
        <div style="background: var(--paper); border: 3px solid var(--ink); box-shadow: 4px 4px 0px var(--ink); padding: 14px 16px;">
          <span class="tag bg-blue" style="color:#FFF; margin-bottom: 6px;">FIX 04 // PROOF</span>
          <div style="font-family: var(--font-display); font-size: 16.5px; text-transform: uppercase;">Build Public Proof of Work</div>
          <p style="font-size: 14.5px; line-height: 1.4; color: #222; margin-top: 4px;">Publish clean repos, thesis write-ups, and system diagrams so hiring leads trust your craft.</p>
        </div>
      </div>
    </div>

    ${renderAudioWaveformBar('ALL 5 EPISODES LIVE // SYSTEMS & SIGNALS FM')}

    ${renderClosingCta({
      epBadge: 'LISTEN TO ALL 5 EPISODES',
      headline: 'CONNECT WITH ARUN JOSE & EXPLORE THE FULL SERIES',
      subtitle: 'Dive into individual 4-page episode guides, architecture notes, and Applied AI research:',
      urlText: 'iamarunjose.github.io/portfolio/media',
      portraitDataUri: portraitSunglasses
    })}
  </div>

  <div class="bottom-bar bottom-yellow">
    <span>SERIES 01 // END OF TRANSMISSION</span>
    <span>[06 / 06]</span>
  </div>
</section>
`;

renderCarouselBundle({
  outDir,
  pdfName: 'Arun_Jose_Podcast_Series_LinkedIn_Carousel.pdf',
  title: 'Arun Jose — India to Germany & Denmark Podcast Series Carousel',
  slidesHtml: [slide1, slide2, slide3, slide4, slide5, slide6],
  artifactPrefix: 'podcast-carousel',
  copyPdfToArtifacts: true
});
