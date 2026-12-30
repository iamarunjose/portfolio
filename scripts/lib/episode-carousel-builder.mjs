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
} from './memphis-pdf-kit.mjs';

/**
 * Custom per-episode inline SVG infographics & architecture diagrams (rendered on Slide 2)
 */
export const EPISODE_DIAGRAMS = {
  'episode-01': {
    file: 'FIG_01 // INDIA_TO_TU_CHEMNITZ_TIMELINE.SVG',
    tag: 'ROADMAP',
    svg: `
      <svg viewBox="0 0 920 220" style="width:100%; height:215px; display:block;">
        <defs>
          <marker id="arr01" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,1 L9,5 L0,9 z" fill="#171717" />
          </marker>
        </defs>
        <!-- Connecting Spine -->
        <line x1="90" y1="68" x2="830" y2="68" stroke="#171717" stroke-width="5" />

        <!-- Node 1 -->
        <rect x="24" y="20" width="190" height="96" fill="#171717" />
        <rect x="18" y="14" width="190" height="96" fill="#FFDE43" stroke="#171717" stroke-width="3.5" />
        <rect x="18" y="14" width="190" height="24" fill="#171717" />
        <text x="113" y="30" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#FFDE43">PHASE 01 // WEEKS 1–3</text>
        <text x="113" y="60" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="15" fill="#171717">ANMELDUNG</text>
        <text x="113" y="80" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#171717">Blocked Acct + Visa</text>
        <text x="113" y="96" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#171717">+ Health Insurance</text>

        <!-- Node 2 -->
        <rect x="250" y="20" width="190" height="96" fill="#171717" />
        <rect x="244" y="14" width="190" height="96" fill="#FFFDF9" stroke="#171717" stroke-width="3.5" />
        <rect x="244" y="14" width="190" height="24" fill="#FF5793" stroke="#171717" stroke-width="2" />
        <text x="339" y="30" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#171717">PHASE 02 // SEM 1</text>
        <text x="339" y="60" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="15" fill="#171717">100% EXAMS</text>
        <text x="339" y="80" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#171717">Self-Study Discipline</text>
        <text x="339" y="96" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#171717">Zero Attendance Checks</text>

        <!-- Node 3 -->
        <rect x="476" y="20" width="190" height="96" fill="#171717" />
        <rect x="470" y="14" width="190" height="96" fill="#38D8C4" stroke="#171717" stroke-width="3.5" />
        <rect x="470" y="14" width="190" height="24" fill="#171717" />
        <text x="565" y="30" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#38D8C4">PHASE 03 // SEM 2+</text>
        <text x="565" y="60" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="15" fill="#171717">WERKSTUDENT</text>
        <text x="565" y="80" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#171717">20h/Wk Tech Roles</text>
        <text x="565" y="96" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#171717">B1 German Unlocked</text>

        <!-- Node 4 -->
        <rect x="702" y="20" width="200" height="96" fill="#171717" />
        <rect x="696" y="14" width="200" height="96" fill="#377AF5" stroke="#171717" stroke-width="3.5" />
        <rect x="696" y="14" width="200" height="24" fill="#FFDE43" stroke="#171717" stroke-width="2" />
        <text x="796" y="30" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#171717">PHASE 04 // GRADUATION</text>
        <text x="796" y="60" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="15" fill="#FFFFFF">MSc THESIS</text>
        <text x="796" y="80" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#FFF7E8">Applied AI &amp; Research</text>
        <text x="796" y="96" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#FFDE43">Full-Time EU Career</text>

        <!-- Bottom Reality Gauge -->
        <rect x="18" y="136" width="878" height="68" fill="#171717" />
        <text x="36" y="160" font-family="Space Mono, monospace" font-size="12" font-weight="700" fill="#FFDE43">GERMAN UNIVERSITY ASSESSMENT REALITY:</text>
        <rect x="36" y="172" width="760" height="20" fill="#FF5793" stroke="#FFF7E8" stroke-width="2" />
        <text x="416" y="186" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#171717">90–100% SINGLE WRITTEN OR ORAL FINAL EXAM</text>
        <rect x="796" y="172" width="82" height="20" fill="#38D8C4" stroke="#FFF7E8" stroke-width="2" />
        <text x="837" y="186" text-anchor="middle" font-family="Space Mono, monospace" font-size="10" font-weight="700" fill="#171717">LAB</text>
      </svg>
    `
  },

  'episode-02': {
    file: 'FIG_02 // WERKSTUDENT_CONVERSION_FUNNEL.SVG',
    tag: 'CAREER FUNNEL',
    svg: `
      <svg viewBox="0 0 920 220" style="width:100%; height:215px; display:block;">
        <!-- Track A: Generic Portal -->
        <rect x="24" y="18" width="415" height="114" fill="#171717" />
        <rect x="18" y="12" width="415" height="114" fill="#FFFDF9" stroke="#171717" stroke-width="3.5" />
        <rect x="18" y="12" width="415" height="28" fill="#FF5793" stroke="#171717" stroke-width="2.5" />
        <text x="32" y="31" font-family="Space Mono, monospace" font-size="12" font-weight="700" fill="#171717">APPROACH A // SPRAY-AND-PRAY PORTAL</text>
        <text x="32" y="64" font-family="Archivo Black, sans-serif" font-size="18" fill="#171717">200 GENERIC CLICKS</text>
        <rect x="32" y="78" width="380" height="22" fill="#FFF7E8" stroke="#171717" stroke-width="2" />
        <rect x="32" y="78" width="22" height="22" fill="#FF5793" />
        <text x="64" y="93" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#171717">~1% RESPONSE // LOST IN ATS FILTER</text>

        <!-- Track B: Targeted + Lead Ping -->
        <rect x="486" y="18" width="415" height="114" fill="#171717" />
        <rect x="480" y="12" width="415" height="114" fill="#38D8C4" stroke="#171717" stroke-width="3.5" />
        <rect x="480" y="12" width="415" height="28" fill="#171717" />
        <text x="494" y="31" font-family="Space Mono, monospace" font-size="12" font-weight="700" fill="#FFDE43">APPROACH B // SIEMENS WINNING FORMULA</text>
        <text x="494" y="64" font-family="Archivo Black, sans-serif" font-size="18" fill="#171717">5 TAILORED APPS + LEAD DM</text>
        <rect x="494" y="78" width="380" height="22" fill="#FFFDF9" stroke="#171717" stroke-width="2" />
        <rect x="494" y="78" width="248" height="22" fill="#FFDE43" stroke="#171717" stroke-width="2" />
        <text x="618" y="93" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#171717">HIGH INTERVIEW CONVERSION</text>

        <!-- Weekly Schedule Split Bar -->
        <rect x="18" y="142" width="877" height="64" fill="#171717" />
        <text x="36" y="164" font-family="Space Mono, monospace" font-size="12" font-weight="700" fill="#38D8C4">WEEKLY OPERATING CADENCE (GERMAN STUDENT VISA RULES):</text>
        <rect x="36" y="174" width="380" height="22" fill="#FFDE43" stroke="#FFF7E8" stroke-width="2" />
        <text x="226" y="189" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#171717">MON–WED: MSc CLASSES &amp; EXAMS</text>
        <rect x="424" y="174" width="290" height="22" fill="#FF5793" stroke="#FFF7E8" stroke-width="2" />
        <text x="569" y="189" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#171717">THU–FRI: SIEMENS 20H/WK</text>
        <rect x="722" y="174" width="154" height="22" fill="#377AF5" stroke="#FFF7E8" stroke-width="2" />
        <text x="799" y="189" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#FFFFFF">SEM BREAK: 40H</text>
      </svg>
    `
  },

  'episode-03': {
    file: 'FIG_03 // CULTURE_DIFF_DE_VS_DK.SVG',
    tag: 'CULTURE DIFF',
    svg: `
      <svg viewBox="0 0 920 220" style="width:100%; height:215px; display:block;">
        <!-- Germany Column -->
        <rect x="24" y="14" width="410" height="194" fill="#171717" />
        <rect x="18" y="8" width="410" height="194" fill="#FFFDF9" stroke="#171717" stroke-width="3.5" />
        <rect x="18" y="8" width="410" height="32" fill="#FFDE43" stroke="#171717" stroke-width="2.5" />
        <text x="223" y="29" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="15" fill="#171717">GERMANY // STRUCTURED PRECISION</text>
        <rect x="34" y="54" width="378" height="38" fill="#FFF7E8" stroke="#171717" stroke-width="2" />
        <text x="48" y="78" font-family="Space Mono, monospace" font-size="12.5" font-weight="700" fill="#171717">TITLES: Formal "Herr / Frau" &amp; Rank</text>
        <rect x="34" y="102" width="378" height="38" fill="#FFF7E8" stroke="#171717" stroke-width="2" />
        <text x="48" y="126" font-family="Space Mono, monospace" font-size="12.5" font-weight="700" fill="#171717">DELIVERY: Upfront Exhaustive Specs</text>
        <rect x="34" y="150" width="378" height="38" fill="#FFF7E8" stroke="#171717" stroke-width="2" />
        <text x="48" y="174" font-family="Space Mono, monospace" font-size="12.5" font-weight="700" fill="#171717">HOURS: 35–40h Standard Industrial</text>

        <!-- Center Diff Badge -->
        <polygon points="460,65 496,105 460,145 424,105" fill="#FF5793" stroke="#171717" stroke-width="3.5" />
        <text x="460" y="110" text-anchor="middle" font-family="Space Mono, monospace" font-size="12" font-weight="700" fill="#171717">VS</text>

        <!-- Denmark Column -->
        <rect x="496" y="14" width="410" height="194" fill="#171717" />
        <rect x="490" y="8" width="410" height="194" fill="#38D8C4" stroke="#171717" stroke-width="3.5" />
        <rect x="490" y="8" width="410" height="32" fill="#171717" />
        <text x="695" y="29" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="15" fill="#FFDE43">DENMARK // HYPER-FLAT TRUST</text>
        <rect x="506" y="54" width="378" height="38" fill="#FFFDF9" stroke="#171717" stroke-width="2" />
        <text x="520" y="78" font-family="Space Mono, monospace" font-size="12.5" font-weight="700" fill="#171717">TITLES: First-Name VPs on Day 1</text>
        <rect x="506" y="102" width="378" height="38" fill="#FFFDF9" stroke="#171717" stroke-width="2" />
        <text x="520" y="126" font-family="Space Mono, monospace" font-size="12.5" font-weight="700" fill="#171717">DELIVERY: Consensus + High Autonomy</text>
        <rect x="506" y="150" width="378" height="38" fill="#FFFDF9" stroke="#171717" stroke-width="2" />
        <text x="520" y="174" font-family="Space Mono, monospace" font-size="12.5" font-weight="700" fill="#171717">HOURS: Sacred 37h (16:00 Empty Office)</text>
      </svg>
    `
  },

  'episode-04': {
    file: 'FIG_04 // DANISH_PAYSLIP_ANATOMY.SVG',
    tag: 'TAX FLOW',
    svg: `
      <svg viewBox="0 0 920 220" style="width:100%; height:215px; display:block;">
        <!-- Flow Step 1 -->
        <rect x="22" y="18" width="190" height="98" fill="#171717" />
        <rect x="16" y="12" width="190" height="98" fill="#FFDE43" stroke="#171717" stroke-width="3.5" />
        <text x="111" y="42" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#171717">STEP 01 // GROSS</text>
        <text x="111" y="72" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="22" fill="#171717">100% BASE</text>
        <text x="111" y="96" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#171717">+ 8–10% Emp. Pension</text>

        <line x1="210" y1="62" x2="244" y2="62" stroke="#171717" stroke-width="4" />

        <!-- Step 2 -->
        <rect x="250" y="18" width="190" height="98" fill="#171717" />
        <rect x="244" y="12" width="190" height="98" fill="#FF5793" stroke="#171717" stroke-width="3.5" />
        <text x="339" y="42" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#171717">STEP 02 // LABOR</text>
        <text x="339" y="72" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="22" fill="#171717">-8% AM-TAX</text>
        <text x="339" y="96" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#171717">Flat AM-bidrag</text>

        <line x1="438" y1="62" x2="472" y2="62" stroke="#171717" stroke-width="4" />

        <!-- Step 3 -->
        <rect x="478" y="18" width="195" height="98" fill="#171717" />
        <rect x="472" y="12" width="195" height="98" fill="#38D8C4" stroke="#171717" stroke-width="3.5" />
        <text x="569" y="42" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#171717">STEP 03 // CREDITS</text>
        <text x="569" y="72" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="21" fill="#171717">-FRADRAG</text>
        <text x="569" y="96" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#171717">Tax-Free Allowance</text>

        <line x1="671" y1="62" x2="705" y2="62" stroke="#171717" stroke-width="4" />

        <!-- Step 4 -->
        <rect x="711" y="18" width="195" height="98" fill="#171717" />
        <rect x="705" y="12" width="195" height="98" fill="#377AF5" stroke="#171717" stroke-width="3.5" />
        <text x="802" y="42" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#FFDE43">NET EFFECTIVE</text>
        <text x="802" y="72" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="22" fill="#FFFFFF">~59–63%</text>
        <text x="802" y="96" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#FFF7E8">Take-Home Cash</text>

        <!-- Bottom Taxes Buy Ribbon -->
        <rect x="16" y="134" width="884" height="72" fill="#171717" />
        <text x="36" y="158" font-family="Space Mono, monospace" font-size="12" font-weight="700" fill="#FFDE43">WHAT YOUR ~37–41% EFFECTIVE TAX ACTUALLY REPLACES:</text>
        <rect x="36" y="170" width="205" height="24" fill="#38D8C4" />
        <text x="138" y="186" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#171717">0 DKK HEALTHCARE</text>
        <rect x="252" y="170" width="205" height="24" fill="#FFDE43" />
        <text x="354" y="186" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#171717">SUBSIDIZED CHILDCARE</text>
        <rect x="468" y="170" width="205" height="24" fill="#FF5793" />
        <text x="570" y="186" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#171717">FREE UNIVERSITY / SU</text>
        <rect x="684" y="170" width="200" height="24" fill="#FFF7E8" />
        <text x="784" y="186" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#171717">MODERN TRANSIT &amp; SAFETY</text>
      </svg>
    `
  },

  'episode-05': {
    file: 'FIG_05 // JOB_HUNT_DEBUG_DIFF.SH',
    tag: 'RETRO DIFF',
    svg: `
      <svg viewBox="0 0 920 220" style="width:100%; height:215px; display:block; background:#171717;">
        <rect x="16" y="16" width="434" height="188" fill="#222222" stroke="#FF5793" stroke-width="3" />
        <rect x="16" y="16" width="434" height="28" fill="#FF5793" />
        <text x="30" y="35" font-family="Space Mono, monospace" font-size="12" font-weight="700" fill="#171717">- BROKEN STRATEGY [ERR_404_NO_REPLY]</text>
        <text x="30" y="68" font-family="Space Mono, monospace" font-size="13" font-weight="700" fill="#FF5793">- 200 Mass-Click Portal Applications</text>
        <text x="30" y="96" font-family="Space Mono, monospace" font-size="13" font-weight="700" fill="#FFF7E8">- Generic 3-Page Unfiltered Resume</text>
        <text x="30" y="124" font-family="Space Mono, monospace" font-size="13" font-weight="700" fill="#FFF7E8">- Highlighting "Lines of Code" Only</text>
        <text x="30" y="152" font-family="Space Mono, monospace" font-size="13" font-weight="700" fill="#FFF7E8">- Waiting Until Graduation to Network</text>
        <text x="30" y="184" font-family="Space Mono, monospace" font-size="13" font-weight="700" fill="#FFDE43">RESULT: 0.5% Interview Callback Rate</text>

        <rect x="470" y="16" width="434" height="188" fill="#171717" stroke="#38D8C4" stroke-width="3" />
        <rect x="470" y="16" width="434" height="28" fill="#38D8C4" />
        <text x="484" y="35" font-family="Space Mono, monospace" font-size="12" font-weight="700" fill="#171717">+ FIXED PIPELINE [STATUS_200_OFFER]</text>
        <text x="484" y="68" font-family="Space Mono, monospace" font-size="13" font-weight="700" fill="#38D8C4">+ 5 Tailored Applications / Week</text>
        <text x="484" y="96" font-family="Space Mono, monospace" font-size="13" font-weight="700" fill="#FFF7E8">+ Match Exact CI/CD &amp; Ops Keywords</text>
        <text x="484" y="124" font-family="Space Mono, monospace" font-size="13" font-weight="700" fill="#FFF7E8">+ Showcase Testing, Logs &amp; Architecture</text>
        <text x="484" y="152" font-family="Space Mono, monospace" font-size="13" font-weight="700" fill="#FFF7E8">+ Direct Context Outreach + Public Repos</text>
        <text x="484" y="184" font-family="Space Mono, monospace" font-size="13" font-weight="700" fill="#FFDE43">RESULT: Siemens Working Student -&gt; Full-Time</text>
      </svg>
    `
  },

  'episode-06-observability-engineering': {
    file: 'FIG_06 // TELEMETRY_OBSERVABILITY_LOOP.SVG',
    tag: 'ARCHITECTURE',
    svg: `
      <svg viewBox="0 0 920 220" style="width:100%; height:215px; display:block;">
        <!-- 3 Pillars -->
        <rect x="24" y="18" width="215" height="54" fill="#171717" />
        <rect x="18" y="12" width="215" height="54" fill="#FFDE43" stroke="#171717" stroke-width="3" />
        <text x="125" y="45" text-anchor="middle" font-family="Space Mono, monospace" font-size="14" font-weight="700" fill="#171717">METRICS (TIME-SERIES)</text>

        <rect x="24" y="86" width="215" height="54" fill="#171717" />
        <rect x="18" y="80" width="215" height="54" fill="#38D8C4" stroke="#171717" stroke-width="3" />
        <text x="125" y="113" text-anchor="middle" font-family="Space Mono, monospace" font-size="14" font-weight="700" fill="#171717">STRUCTURED LOGS</text>

        <rect x="24" y="154" width="215" height="54" fill="#171717" />
        <rect x="18" y="148" width="215" height="54" fill="#FF5793" stroke="#171717" stroke-width="3" />
        <text x="125" y="181" text-anchor="middle" font-family="Space Mono, monospace" font-size="14" font-weight="700" fill="#171717">DISTRIBUTED TRACES</text>

        <!-- Connectors -->
        <line x1="233" y1="39" x2="340" y2="105" stroke="#171717" stroke-width="4.5" />
        <line x1="233" y1="107" x2="340" y2="107" stroke="#171717" stroke-width="4.5" />
        <line x1="233" y1="175" x2="340" y2="109" stroke="#171717" stroke-width="4.5" />

        <!-- Center Collector -->
        <rect x="346" y="44" width="248" height="134" fill="#171717" />
        <rect x="340" y="38" width="248" height="134" fill="#FFFDF9" stroke="#171717" stroke-width="3.5" />
        <rect x="340" y="38" width="248" height="32" fill="#377AF5" stroke="#171717" stroke-width="3" />
        <text x="464" y="59" text-anchor="middle" font-family="Space Mono, monospace" font-size="12" font-weight="700" fill="#FFFFFF">W3C TRACE_ID ENGINE</text>
        <text x="464" y="96" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="16" fill="#171717">OPENTELEMETRY</text>
        <text x="464" y="122" text-anchor="middle" font-family="Space Mono, monospace" font-size="12" font-weight="700" fill="#171717">Correlates Latency + Errors</text>
        <text x="464" y="144" text-anchor="middle" font-family="Space Mono, monospace" font-size="12" font-weight="700" fill="#171717">Across Every Service Hop</text>

        <line x1="588" y1="105" x2="660" y2="105" stroke="#171717" stroke-width="5" />

        <!-- Right Outcome Box -->
        <rect x="666" y="34" width="240" height="154" fill="#171717" />
        <rect x="660" y="28" width="240" height="154" fill="#171717" stroke="#38D8C4" stroke-width="3.5" />
        <text x="780" y="58" text-anchor="middle" font-family="Space Mono, monospace" font-size="12" font-weight="700" fill="#FFDE43">ACTIONABLE SIGNALS</text>
        <rect x="676" y="72" width="208" height="28" fill="#38D8C4" />
        <text x="780" y="91" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#171717">SLO USER IMPACT ALERTS</text>
        <rect x="676" y="108" width="208" height="28" fill="#FFDE43" />
        <text x="780" y="127" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#171717">ZERO ALERT FATIGUE</text>
        <rect x="676" y="144" width="208" height="28" fill="#FF5793" />
        <text x="780" y="163" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#171717">2-CLICK ROOT CAUSE</text>
      </svg>
    `
  },

  'episode-07-eliminating-engineering-toil': {
    file: 'FIG_07 // THE_RULE_OF_THREE_PIPELINE.SVG',
    tag: 'SRE RULE',
    svg: `
      <svg viewBox="0 0 920 220" style="width:100%; height:215px; display:block;">
        <!-- Step 1 -->
        <rect x="24" y="18" width="265" height="118" fill="#171717" />
        <rect x="18" y="12" width="265" height="118" fill="#FFFDF9" stroke="#171717" stroke-width="3.5" />
        <rect x="18" y="12" width="265" height="30" fill="#FFDE43" stroke="#171717" stroke-width="2.5" />
        <text x="150" y="32" text-anchor="middle" font-family="Space Mono, monospace" font-size="13" font-weight="700" fill="#171717">1ST TIME // MANUAL</text>
        <text x="150" y="68" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="17" fill="#171717">DO IT BY HAND</text>
        <text x="150" y="94" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#171717">Discover Edge Cases &amp;</text>
        <text x="150" y="112" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#171717">Hidden Dependencies</text>

        <line x1="283" y1="71" x2="325" y2="71" stroke="#171717" stroke-width="5" />

        <!-- Step 2 -->
        <rect x="331" y="18" width="265" height="118" fill="#171717" />
        <rect x="325" y="12" width="265" height="118" fill="#38D8C4" stroke="#171717" stroke-width="3.5" />
        <rect x="325" y="12" width="265" height="30" fill="#171717" />
        <text x="457" y="32" text-anchor="middle" font-family="Space Mono, monospace" font-size="13" font-weight="700" fill="#38D8C4">2ND TIME // DOCUMENT</text>
        <text x="457" y="68" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="17" fill="#171717">WRITE RUNBOOK.MD</text>
        <text x="457" y="94" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#171717">Standardize Exact Steps</text>
        <text x="457" y="112" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#171717">&amp; Pre-Flight Checks</text>

        <line x1="590" y1="71" x2="632" y2="71" stroke="#171717" stroke-width="5" />

        <!-- Step 3 -->
        <rect x="638" y="18" width="265" height="118" fill="#171717" />
        <rect x="632" y="12" width="265" height="118" fill="#FF5793" stroke="#171717" stroke-width="3.5" />
        <rect x="632" y="12" width="265" height="30" fill="#171717" />
        <text x="764" y="32" text-anchor="middle" font-family="Space Mono, monospace" font-size="13" font-weight="700" fill="#FFDE43">3RD TIME // AUTOMATE</text>
        <text x="764" y="68" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="17" fill="#171717">CODIFY INTO CI/CD</text>
        <text x="764" y="94" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#171717">Deterministic Script +</text>
        <text x="764" y="112" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#171717">Tests + Clear Logs</text>

        <!-- Bottom Math Bar -->
        <rect x="18" y="146" width="879" height="60" fill="#171717" />
        <text x="36" y="170" font-family="Space Mono, monospace" font-size="12" font-weight="700" fill="#FFDE43">THE HIDDEN MATH OF MANUAL TOIL (15 MIN/DAY PER ENGINEER):</text>
        <text x="36" y="192" font-family="Space Mono, monospace" font-size="13" font-weight="700" fill="#38D8C4">10 ENGINEERS x 15 MIN/DAY = 650+ HOURS SAVED/YEAR BY ELIMINATING 1 WORKFLOW</text>
      </svg>
    `
  },

  'episode-10-vector-search-vs-knowledge-graphs': {
    file: 'FIG_10 // HYBRID_GRAPHRAG_ARCHITECTURE.SVG',
    tag: 'HYBRID AI',
    svg: `
      <svg viewBox="0 0 920 220" style="width:100%; height:215px; display:block;">
        <!-- Query Box -->
        <rect x="24" y="62" width="175" height="100" fill="#171717" />
        <rect x="18" y="56" width="175" height="100" fill="#FFDE43" stroke="#171717" stroke-width="3.5" />
        <text x="105" y="96" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="15" fill="#171717">TECHNICAL</text>
        <text x="105" y="118" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="15" fill="#171717">SPEC QUERY</text>
        <text x="105" y="140" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#171717">[High-Stakes AI]</text>

        <!-- Arrows -->
        <path d="M193 90 L282 52" stroke="#171717" stroke-width="4.5" fill="none" />
        <path d="M193 122 L282 162" stroke="#171717" stroke-width="4.5" fill="none" />

        <!-- Channel 1: Vector -->
        <rect x="288" y="18" width="286" height="82" fill="#171717" />
        <rect x="282" y="12" width="286" height="82" fill="#38D8C4" stroke="#171717" stroke-width="3.5" />
        <text x="425" y="42" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="15" fill="#171717">DENSE VECTOR + BM25</text>
        <text x="425" y="64" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#171717">Captures Semantic Similarity</text>
        <text x="425" y="82" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" fill="#171717">(Fails Multi-Hop Logic Alone)</text>

        <!-- Channel 2: KG -->
        <rect x="288" y="124" width="286" height="82" fill="#171717" />
        <rect x="282" y="118" width="286" height="82" fill="#FF5793" stroke="#171717" stroke-width="3.5" />
        <text x="425" y="148" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="15" fill="#171717">KNOWLEDGE GRAPH</text>
        <text x="425" y="170" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#171717">Multi-Hop Entity Traversal</text>
        <text x="425" y="188" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" fill="#171717">(Enforces Structural Rules)</text>

        <!-- Arrows to output -->
        <path d="M568 52 L658 94" stroke="#171717" stroke-width="4.5" fill="none" />
        <path d="M568 162 L658 122" stroke="#171717" stroke-width="4.5" fill="none" />

        <!-- Fusion Box -->
        <rect x="664" y="42" width="242" height="136" fill="#171717" />
        <rect x="658" y="36" width="242" height="136" fill="#FFFDF9" stroke="#171717" stroke-width="3.5" />
        <rect x="658" y="36" width="242" height="32" fill="#377AF5" stroke="#171717" stroke-width="3" />
        <text x="779" y="57" text-anchor="middle" font-family="Space Mono, monospace" font-size="12" font-weight="700" fill="#FFFFFF">RRF + HYBRID REASONER</text>
        <text x="779" y="96" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="15" fill="#171717">AUDITABLE ANSWER</text>
        <text x="779" y="120" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#171717">+ Traceable Evidence</text>
        <text x="779" y="142" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#377AF5">-70% Hallucination Rate</text>
      </svg>
    `
  },

  'episode-13-codebase-intelligence-ast': {
    file: 'FIG_13 // AST_CODEBASE_GRAPH_PIPELINE.SVG',
    tag: 'CODE GRAPH',
    svg: `
      <svg viewBox="0 0 920 220" style="width:100%; height:215px; display:block;">
        <!-- Box 1: Source -->
        <rect x="22" y="24" width="190" height="108" fill="#171717" />
        <rect x="16" y="18" width="190" height="108" fill="#FFFDF9" stroke="#171717" stroke-width="3.5" />
        <rect x="16" y="18" width="190" height="26" fill="#FFDE43" stroke="#171717" stroke-width="2.5" />
        <text x="111" y="36" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#171717">01 // SOURCE REPO</text>
        <text x="111" y="72" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="16" fill="#171717">.TS / .PY / .ASTRO</text>
        <text x="111" y="98" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#171717">Raw Unparsed Files</text>

        <line x1="206" y1="72" x2="246" y2="72" stroke="#171717" stroke-width="4.5" />

        <!-- Box 2: Tree-Sitter -->
        <rect x="252" y="24" width="190" height="108" fill="#171717" />
        <rect x="246" y="18" width="190" height="108" fill="#38D8C4" stroke="#171717" stroke-width="3.5" />
        <rect x="246" y="18" width="190" height="26" fill="#171717" />
        <text x="341" y="36" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#38D8C4">02 // TREE-SITTER</text>
        <text x="341" y="72" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="16" fill="#171717">AST PARSER</text>
        <text x="341" y="98" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#171717">Symbols &amp; Call Signatures</text>

        <line x1="436" y1="72" x2="476" y2="72" stroke="#171717" stroke-width="4.5" />

        <!-- Box 3: Knowledge Graph -->
        <rect x="482" y="24" width="190" height="108" fill="#171717" />
        <rect x="476" y="18" width="190" height="108" fill="#FF5793" stroke="#171717" stroke-width="3.5" />
        <rect x="476" y="18" width="190" height="26" fill="#171717" />
        <text x="571" y="36" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#FFDE43">03 // DEPENDENCY</text>
        <text x="571" y="72" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="16" fill="#171717">CALL GRAPH</text>
        <text x="571" y="98" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#171717">IMPORTS / CALLS Edges</text>

        <line x1="666" y1="72" x2="706" y2="72" stroke="#171717" stroke-width="4.5" />

        <!-- Box 4: Agent -->
        <rect x="712" y="24" width="192" height="108" fill="#171717" />
        <rect x="706" y="18" width="192" height="108" fill="#377AF5" stroke="#171717" stroke-width="3.5" />
        <rect x="706" y="18" width="192" height="26" fill="#FFDE43" stroke="#171717" stroke-width="2.5" />
        <text x="802" y="36" text-anchor="middle" font-family="Space Mono, monospace" font-size="11.5" font-weight="700" fill="#171717">04 // AI AGENT</text>
        <text x="802" y="72" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="15" fill="#FFFFFF">EXACT SUBGRAPH</text>
        <text x="802" y="98" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="700" fill="#FFDE43">-85% Context Tokens</text>

        <!-- Bottom Bar -->
        <rect x="16" y="146" width="882" height="58" fill="#171717" />
        <text x="36" y="170" font-family="Space Mono, monospace" font-size="12" font-weight="700" fill="#38D8C4">WHY AST GRAPHS WIN FOR AI CODING AGENTS:</text>
        <text x="36" y="191" font-family="Space Mono, monospace" font-size="12.5" font-weight="700" fill="#FFF7E8">Zero Lost Interface Contracts  •  Instant Blast-Radius Check  •  98% Compile Success</text>
      </svg>
    `
  }
};

/**
 * Complete unified dataset for all 9 4-page podcast carousels
 */
export const ALL_EPISODES = [
  // ======================== CATEGORY 1: EUROPE CAREER ========================
  {
    id: 'episode-01',
    category: 'europe',
    folder: 'episode-01',
    pdfName: 'Arun_Jose_Episode_01_TU_Chemnitz.pdf',
    epCode: 'EPISODE 01',
    categoryBadge: 'GERMANY & STUDY',
    portraitFile: 'arun-portrait-memphis.jpg',
    portraitCaption: 'ARUN JOSE // TU CHEMNITZ ALUM',
    coverTheme: 'theme-cream',
    slide2Theme: 'theme-teal',
    slide3Theme: 'theme-cream',
    coverTitleLine1: 'FROM INDIA TO GERMANY:',
    coverBannerText: 'MSc WEB ENGINEERING',
    coverBannerBg: 'bg-teal',
    coverTitleLine3: 'AT TU CHEMNITZ',
    coverQuote:
      'Culture shock, navigating the German academic examination system, language barriers vs. English-taught degrees, and how Chemnitz shaped my career.',
    chapters: [
      '01 // Culture Shock & Saxony Arrival',
      '02 // German 100% Exam System Rigor',
      '03 // English Lectures vs. Everyday German',
      '04 // Top 4 Prospective Student Tips'
    ],
    slide2: {
      topTag: 'ARRIVAL & CULTURE',
      badge: 'PART 01 // ARRIVAL REALITY',
      title: 'CULTURE SHOCK & LANDING IN SAXONY',
      subtitle: 'Moving from India to Saxony: navigating bureaucracy, quiet Sunday streets, and building community.',
      cards: [
        {
          code: '01 // PAPERWORK',
          title: 'The Bureaucracy Gauntlet',
          accent: 'bg-pink',
          desc: 'First 3 weeks revolve around Anmeldung, health insurance activation, unblocking Sperrkonto, and biometric residence cards.'
        },
        {
          code: '02 // SILENCE',
          title: 'Ruhezeit & Closed Sundays',
          accent: 'bg-yellow',
          desc: 'Unlike bustling Indian evenings, German Sundays are silent. Grocery stores close cleanly and neighborhood quiet rules apply strictly.'
        },
        {
          code: '03 // COMMUNITY',
          title: 'Finding Your Tribe in Chemnitz',
          accent: 'bg-teal',
          desc: 'TU Chemnitz hosts a tight-knit international tech community. Dorm cookouts and study groups beat winter isolation.'
        }
      ],
      quote: 'Culture shock is not a barrier—it is an unfamiliar rhythm. Once you learn the administrative playbook, German daily life becomes remarkably calm.'
    },
    slide3: {
      topTag: 'ACADEMICS & LANGUAGE',
      badge: 'PART 02 // ACADEMIC RIGOR',
      title: 'GERMAN EXAMS & THE LANGUAGE DIVIDE',
      subtitle: 'How TU Chemnitz coursework differs from continuous-assessment degrees and why B1 German is a superpower.',
      kpis: [
        { value: '100%', label: 'Single Final Exam Weight' },
        { value: 'B1 DE', label: 'Daily Life Target Level' },
        { value: '0 CHECKS', label: 'Attendance Tracking' }
      ],
      rows: [
        {
          code: 'FACTOR A // EXAM PRESSURE',
          title: 'Single High-Stakes Finals Over Homework',
          tag: 'ACADEMIC',
          tagBg: 'bg-yellow',
          accent: '#FF5793',
          desc: 'Most master courses hinge on one 120-minute final exam or oral colloquium. Weekly disciplined study is non-negotiable.'
        },
        {
          code: 'FACTOR B // THESIS QUALITY',
          title: 'Publication-Grade Seminar & Thesis Research',
          tag: 'RESEARCH',
          tagBg: 'bg-teal',
          accent: '#38D8C4',
          desc: 'Professors evaluate rigorous LaTeX formatting, systematic literature surveys, and verifiable empirical benchmarks.'
        },
        {
          code: 'FACTOR C // DAILY LANGUAGE',
          title: 'English Classroom vs. German Streets',
          tag: 'SURVIVAL',
          tagBg: 'bg-pink',
          accent: '#377AF5',
          desc: 'While technical lectures are in English, supermarkets, clinics, and landlords operate in German. Learn B1 early.'
        }
      ],
      quote: 'Nobody checks attendance in Germany. Total academic freedom makes self-discipline your single most important asset.'
    },
    slide4: {
      topTag: 'STUDENT PLAYBOOK',
      badge: 'EPISODE 01 // ACTION CHECKLIST',
      title: 'TOP 4 TIPS FOR PROSPECTIVE STUDENTS',
      subtitle: 'Save this 4-step Germany Master’s survival checklist before booking your flight from India:',
      tips: [
        {
          num: '01',
          accent: 'bg-teal',
          title: 'Learn A1/A2 Before Departure',
          desc: 'Complete foundational German grammar before landing so the first 60 days feel effortless.'
        },
        {
          num: '02',
          accent: 'bg-pink',
          title: 'Pick Practical Lab Modules',
          desc: 'Choose cloud, distributed systems, and applied AI labs that give you real GitHub repositories.'
        },
        {
          num: '03',
          accent: 'bg-yellow',
          title: 'Hunt Werkstudent in Sem 2',
          desc: 'Clear Semester 1 core exams first, then apply for corporate German working student roles.'
        },
        {
          num: '04',
          accent: 'bg-blue',
          title: 'Book Anmeldung Early',
          desc: 'Reserve city registration and Ausländerbehörde slots 4 weeks ahead to avoid visa stress.'
        }
      ],
      ctaHeadline: 'LISTEN TO EPISODE 01 ON SYSTEMS & SIGNALS FM',
      ctaSub: 'Full audio walkthrough of TU Chemnitz modules, cost of living in Saxony, and study routines.'
    }
  },

  {
    id: 'episode-02',
    category: 'europe',
    folder: 'episode-02',
    pdfName: 'Arun_Jose_Episode_02_Siemens_Germany.pdf',
    epCode: 'EPISODE 02',
    categoryBadge: 'SIEMENS PLAYBOOK',
    portraitFile: 'arun-portrait-memphis-smile.jpg',
    portraitCaption: 'ARUN JOSE // SIEMENS ALUM',
    coverTheme: 'theme-cream',
    slide2Theme: 'theme-cream',
    slide3Theme: 'theme-yellow',
    coverTitleLine1: 'HOW I LANDED A',
    coverBannerText: 'WORKING STUDENT JOB',
    coverBannerBg: 'bg-yellow',
    coverTitleLine3: 'AT SIEMENS IN GERMANY',
    coverQuote:
      'German resume formatting, outsmarting application black holes, acing architecture-led interviews, and balancing 20h/week with full-time study.',
    chapters: [
      '01 // Cracking the Conversion Funnel',
      '02 // Tailoring the 1-Page German CV',
      '03 // Architecture Interviews & 20h Balance',
      '04 // 4-Step Corporate Re-Hiring Blueprint'
    ],
    slide2: {
      topTag: 'CV & OUTREACH',
      badge: 'PART 01 // STRATEGY',
      title: 'TAILORING RESUMES FOR GERMAN TECH',
      subtitle: 'Why 200 generic applications fail—and how 5 precision applications unlock industrial engineering offers.',
      cards: [
        {
          code: '01 // STRUCTURE',
          title: '1-Page Chronological Precision',
          accent: 'bg-blue',
          desc: 'Remove generic fluff. Lead with exact tech stacks (CI/CD, Docker, observability), dates, and measurable project impact.'
        },
        {
          code: '02 // REACH',
          title: 'Direct Hiring Lead Context',
          accent: 'bg-teal',
          desc: 'Locate engineering team leads on LinkedIn and send a sharp 3-sentence note tying your GitHub repo to their role.'
        }
      ],
      quote: 'A German Werkstudent position is not a coffee-run internship—you push production code inside agile sprints alongside senior engineers.'
    },
    slide3: {
      topTag: 'INTERVIEWS & SCHEDULE',
      badge: 'PART 02 // EXECUTION',
      title: 'INTERVIEWS & 20H/WEEK BALANCE',
      subtitle: 'Navigating German technical interviews and legally balancing work hours with your MSc course load.',
      kpis: [
        { value: '20 H/WK', label: 'Semester Visa Cap' },
        { value: '40 H/WK', label: 'Break Full-Time Limit' },
        { value: 'DIRECT', label: 'Thesis Alignment' }
      ],
      rows: [
        {
          code: 'STAGE A // INTERVIEW FOCUS',
          title: 'Pragmatic Systems Thinking Over Trick Puzzles',
          tag: 'TECH INTERVIEW',
          tagBg: 'bg-pink',
          accent: '#FF5793',
          desc: 'Siemens discussions focused on debugging pipelines, schema design, testing strategies, and calm problem decomposition.'
        },
        {
          code: 'STAGE B // CALENDAR GUARDRAILS',
          title: 'Strict Block-Scheduling: Class vs. Sprint Days',
          tag: 'TIME BLOCKS',
          tagBg: 'bg-teal',
          accent: '#38D8C4',
          desc: 'Dedicating Thu–Fri solely to Siemens and Mon–Wed to university prevents context-switching burnout.'
        },
        {
          code: 'STAGE C // THESIS BRIDGE',
          title: 'Turn Enterprise Challenges Into Thesis Topics',
          tag: 'RESEARCH ROI',
          tagBg: 'bg-paper',
          accent: '#377AF5',
          desc: 'Aligning compliance, observability, and automation problems with MSc research multiplies academic and career momentum.'
        }
      ],
      quote: 'Working student experience eliminates the classic entry-level catch-22 forever: you graduate with years of EU production experience.'
    },
    slide4: {
      topTag: 'CAREER BLUEPRINT',
      badge: 'EPISODE 02 // ACTION PLAYBOOK',
      title: 'YOUR 4-STEP SIEMENS BLUEPRINT',
      subtitle: 'Replicate this exact playbook to land and thrive in European working student engineering teams:',
      tips: [
        {
          num: '01',
          accent: 'bg-yellow',
          title: 'Ship 2 Containerized Projects',
          desc: 'Deploy end-to-end projects with Docker, automated CI tests, and observability dashboards.'
        },
        {
          num: '02',
          accent: 'bg-teal',
          title: 'Apply to Regional Hubs First',
          desc: 'Chemnitz, Dresden, Erlangen & Nuremberg face far less applicant noise than Berlin or Munich.'
        },
        {
          num: '03',
          accent: 'bg-pink',
          title: 'Master Git & Documentation',
          desc: 'Clean PR descriptions, readable READMEs, and proactive blocker updates win team trust fast.'
        },
        {
          num: '04',
          accent: 'bg-blue',
          title: 'Convert to Full-Time Role',
          desc: 'Deliver reliably as a student and teams will champion your internal full-time transfer.'
        }
      ],
      ctaHeadline: 'LISTEN TO EPISODE 02 ON SYSTEMS & SIGNALS FM',
      ctaSub: 'Full interview question breakdowns, CV structure, and transitioning from Werkstudent to full-time.'
    }
  },

  {
    id: 'episode-03',
    category: 'europe',
    folder: 'episode-03',
    pdfName: 'Arun_Jose_Episode_03_Germany_to_Denmark.pdf',
    epCode: 'EPISODE 03',
    categoryBadge: 'DANISH WORKPLACE',
    portraitFile: 'arun-portrait-memphis-laugh.jpg',
    portraitCaption: 'ARUN JOSE // SIEMENS ENERGY DK',
    coverTheme: 'theme-cream',
    slide2Theme: 'theme-teal',
    slide3Theme: 'theme-cream',
    coverTitleLine1: 'MOVING FROM GERMANY',
    coverBannerText: 'TO DENMARK AS AN ENGINEER',
    coverBannerBg: 'bg-pink',
    coverTitleLine3: 'WORK CULTURE COMPARISON',
    coverQuote:
      'Transitioning from Germany’s structured industrial precision to Denmark’s hyper-flat hierarchy, 37-hour work week, and trust-based engineering.',
    chapters: [
      '01 // Hierarchy Diff: Germany vs. Denmark',
      '02 // First-Name VPs & Open Debate',
      '03 // Sacred 37-Hour Work Week & Trust',
      '04 // 4 Rules to Thrive in Nordic Teams'
    ],
    slide2: {
      topTag: 'ORG STRUCTURE',
      badge: 'PART 01 // WORK CULTURE DIFF',
      title: 'HIERARCHY VS. HYPER-FLAT TEAMS',
      subtitle: 'Germany and Denmark share a border, yet their daily engineering meeting dynamics operate on totally different defaults.',
      cards: [
        {
          code: '01 // FLATNESS',
          title: 'First-Name VPs on Day 1',
          accent: 'bg-yellow',
          desc: 'Drop "Herr/Dr." formalities. Junior engineers openly challenge senior architects over architecture tradeoffs with total mutual respect.'
        },
        {
          code: '02 // CONSENSUS',
          title: 'Merit & Collective Ownership',
          accent: 'bg-pink',
          desc: 'Decisions happen by transparent discussion rather than top-down decree. Once the team agrees, execution runs fast.'
        }
      ],
      quote: 'In Denmark, respect is earned by candor, competence, and teamwork—never by the title printed on your email signature.'
    },
    slide3: {
      topTag: 'WORK-LIFE BALANCE',
      badge: 'PART 02 // TRUST & BALANCE',
      title: 'THE SACRED 37H WEEK & AUTONOMY',
      subtitle: 'How "Frihed under ansvar" (freedom with responsibility) shapes Nordic software delivery and human life.',
      kpis: [
        { value: '37 HRS', label: 'Protected Work Week' },
        { value: '16:00', label: 'Empty Office Exit' },
        { value: 'ZERO', label: 'Micromanagement' }
      ],
      rows: [
        {
          code: 'PRINCIPLE A // PROTECTED EVENINGS',
          title: 'The 16:00 Exodus Is Socially Encouraged',
          tag: 'BALANCE',
          tagBg: 'bg-yellow',
          accent: '#38D8C4',
          desc: 'Leaving by 16:00 (15:00 Fridays) is normal. Habitual overtime signals poor estimation rather than dedication.'
        },
        {
          code: 'PRINCIPLE B // AUTONOMY',
          title: 'Outcome Ownership Over Hours Watched',
          tag: 'TRUST',
          tagBg: 'bg-teal',
          accent: '#FF5793',
          desc: 'Managers define strategic goals while you own architectural choices, sprint sequencing, and deep engineering execution.'
        },
        {
          code: 'PRINCIPLE C // BLAMELESS CULTURE',
          title: 'Psychological Safety in Post-Mortems',
          tag: 'SAFETY',
          tagBg: 'bg-pink',
          accent: '#377AF5',
          desc: 'Production glitches become shared system learnings, never personal witch-hunts.'
        }
      ],
      quote: 'Danish work-life balance is not laziness—it is laser-focused daytime productivity so evenings belong completely to life.'
    },
    slide4: {
      topTag: 'NORDIC PLAYBOOK',
      badge: 'EPISODE 03 // ADAPTATION GUIDE',
      title: '4 WAYS TO THRIVE IN DANISH TECH',
      subtitle: 'Key communication & mindset upgrades when joining an engineering team in Denmark:',
      tips: [
        {
          num: '01',
          accent: 'bg-teal',
          title: 'Take Proactive Initiative',
          desc: 'Spot a pipeline bottleneck? Draft the RFC and demo it rather than waiting for top-down approval.'
        },
        {
          num: '02',
          accent: 'bg-yellow',
          title: 'Keep Feedback Direct & Kind',
          desc: 'Communicate clearly and candidly without excessive hierarchical padding or ambiguity.'
        },
        {
          num: '03',
          accent: 'bg-pink',
          title: 'Join Canteen Frokost & Hygge',
          desc: 'Eating lunch together at 11:45 builds stronger colleague bonds than any corporate offsite.'
        },
        {
          num: '04',
          accent: 'bg-blue',
          title: 'Guard Your Own Boundaries',
          desc: 'Use focus hours wisely so you unplug guilt-free at 16:00 just like your Danish peers.'
        }
      ],
      ctaHeadline: 'LISTEN TO EPISODE 03 ON SYSTEMS & SIGNALS FM',
      ctaSub: 'Unpacking Siemens Energy relocation, Nordic engineering rituals, and settling into Denmark.'
    }
  },

  {
    id: 'episode-04',
    category: 'europe',
    folder: 'episode-04',
    pdfName: 'Arun_Jose_Episode_04_Salary_and_Taxes.pdf',
    epCode: 'EPISODE 04',
    categoryBadge: 'FINANCE & DENMARK',
    portraitFile: 'arun-portrait-memphis-smile.jpg',
    portraitCaption: 'ARUN JOSE // EXPAT FINANCE',
    coverTheme: 'theme-cream',
    slide2Theme: 'theme-cream',
    slide3Theme: 'theme-yellow',
    coverTitleLine1: 'SALARY, TAXES &',
    coverBannerText: 'LIVING IN DENMARK',
    coverBannerBg: 'bg-teal',
    coverTitleLine3: 'AN HONEST EXPAT REALITY',
    coverQuote:
      'Cutting through online myths: AM-bidrag, effective tax rates, free healthcare, employer-matched pensions, and real monthly savings in Denmark.',
    chapters: [
      '01 // Anatomy of a Danish Payslip',
      '02 // Why Effective Tax Is ~38% Not 55%',
      '03 // What Taxes Replace (Health, Ed, Pension)',
      '04 // 4 Expat Financial Rules in Denmark'
    ],
    slide2: {
      topTag: 'TAX MECHANICS',
      badge: 'PART 01 // PAYSLIP REALITY',
      title: 'HOW DANISH TAXATION WORKS',
      subtitle: 'Understanding deductions (Personfradrag) and why engineer take-home pay remains surprisingly strong.',
      cards: [
        {
          code: '01 // AM-BIDRAG',
          title: 'The Flat 8% Labor Tax',
          accent: 'bg-yellow',
          desc: 'Deducted first off gross pay before municipal & state income brackets are computed.'
        },
        {
          code: '02 // FRADRAG',
          title: 'Personal & Commute Deductions',
          accent: 'bg-teal',
          desc: 'Your tax-free baseline allowance plus Befordringsfradrag commute credits significantly cut effective tax down to ~37–41%.'
        }
      ],
      quote: 'Danish gross engineering salaries are structurally calibrated for taxes—high take-home purchasing power stays firmly intact.'
    },
    slide3: {
      topTag: 'VALUE & COSTS',
      badge: 'PART 02 // LIVING & SAVINGS',
      title: 'WHAT YOUR DANISH TAXES BUY',
      subtitle: 'Taxes eliminate catastrophic private bills and fund quiet, reliable infrastructure every single day.',
      kpis: [
        { value: '~39%', label: 'Typical Effective Tax' },
        { value: '+8–10%', label: 'Emp. Pension Match' },
        { value: '0 DKK', label: 'Healthcare Copays' }
      ],
      rows: [
        {
          code: 'VALUE A // ZERO MEDICAL ANXIETY',
          title: 'Universal Free Healthcare & Subsidized Care',
          tag: 'SAFETY NET',
          tagBg: 'bg-teal',
          accent: '#38D8C4',
          desc: 'Doctors, hospital stays, and university education carry zero tuition or copay surprises.'
        },
        {
          code: 'VALUE B // HIDDEN WEALTH',
          title: 'Employer-Matched Pension Compounding',
          tag: 'PENSION',
          tagBg: 'bg-paper',
          accent: '#FF5793',
          desc: 'Enterprise tech contracts typically add 8%–10% directly into retirement funds atop your base pay.'
        },
        {
          code: 'COST C // SMART BUDGETING',
          title: 'Expensive Cars/Dining vs. Regional Living',
          tag: 'BUDGET',
          tagBg: 'bg-pink',
          accent: '#377AF5',
          desc: 'Car ownership & restaurants carry high VAT/taxes; living outside central Copenhagen leaves healthy monthly savings.'
        }
      ],
      quote: 'Denmark trades hyper-consumerism for unmatched peace of mind, high societal trust, and predictable long-term savings.'
    },
    slide4: {
      topTag: 'EXPAT MONEY PLAYBOOK',
      badge: 'EPISODE 04 // ACTION RULES',
      title: '4 MONEY RULES FOR TECH EXPATS',
      subtitle: 'Immediate steps to optimize your Danish financial setup during Month 1:',
      tips: [
        {
          num: '01',
          accent: 'bg-pink',
          title: 'Dial In SKAT Forskud Early',
          desc: 'Update salary & commute mileage on skat.dk to claim full Befordringsfradrag deductions.'
        },
        {
          num: '02',
          accent: 'bg-teal',
          title: 'Join an A-Kasse Unemployment Fund',
          desc: 'For ~500 DKK/mo, secure up to 2 years of income protection during restructuring.'
        },
        {
          num: '03',
          accent: 'bg-yellow',
          title: 'Max Out Aktiesparekonto',
          desc: 'Use Denmark’s 17%-tax stock savings account for broad index investing instead of 27%–42%.'
        },
        {
          num: '04',
          accent: 'bg-blue',
          title: 'Embrace Bike & Train Commutes',
          desc: 'Skip the 150% car registration tax and invest the monthly surplus into savings.'
        }
      ],
      ctaHeadline: 'LISTEN TO EPISODE 04 ON SYSTEMS & SIGNALS FM',
      ctaSub: 'Real sample monthly budget breakdown, MitID & NemKonto setup, and expat living tips.'
    }
  },

  {
    id: 'episode-05',
    category: 'europe',
    folder: 'episode-05',
    pdfName: 'Arun_Jose_Episode_05_Job_Mistakes_and_Advice.pdf',
    epCode: 'EPISODE 05',
    categoryBadge: 'RETROSPECTIVE',
    portraitFile: 'arun-portrait-memphis-sunglasses.jpg',
    portraitCaption: 'ARUN JOSE // 4-YEAR RETRO',
    coverTheme: 'theme-cream',
    slide2Theme: 'theme-teal',
    slide3Theme: 'theme-cream',
    coverTitleLine1: 'THE MISTAKES I MADE',
    coverBannerText: 'APPLYING TO EU TECH JOBS',
    coverBannerBg: 'bg-pink',
    coverTitleLine3: '4 YEARS LATER ADVICE',
    coverQuote:
      'What worked, what failed, and the exact career shifts that turned months of automated rejections into offers across Germany & Denmark.',
    chapters: [
      '01 // Career Debug Diff: 404 vs 200',
      '02 // Mistake: 200 Generic Applications',
      '03 // Networking Late & Silent Grinding',
      '04 // 4-Year Advice to Younger Arun'
    ],
    slide2: {
      topTag: 'MISTAKES DEBUGGED',
      badge: 'PART 01 // ERROR LOGS',
      title: 'DEBUGGING EARLY REJECTIONS',
      subtitle: 'Comparing the exact behaviors that produce silence vs. recruiter callbacks in European tech:',
      cards: [
        {
          code: 'ERR 01 // SPRAY-PRAY',
          title: '200 Portals -> Zero Replies',
          accent: 'bg-pink',
          desc: 'Sending one static CV across 200 portals wastes energy. Five tailored applications aligned to team stacks outperform 200 blind clicks.'
        },
        {
          code: 'ERR 02 // CODE ONLY',
          title: 'Ignoring Tests & System Reliability',
          accent: 'bg-yellow',
          desc: 'European industrial engineering prizes observability, CI/CD, and test reliability far more than raw hackathon coding speed.'
        }
      ],
      quote: 'Coding syntax is only 20% of enterprise engineering. The remaining 80% is testing, telemetry, architecture, and clear communication.'
    },
    slide3: {
      topTag: 'NETWORK & VISIBILITY',
      badge: 'PART 02 // HIDDEN SIGNALS',
      title: 'NETWORKING LATE & SILENT GRIND',
      subtitle: 'Why building visible proof-of-work in Semester 1 beats frantic networking before visa expiry.',
      kpis: [
        { value: '5 / WK', label: 'Precision Applications' },
        { value: 'SEM 1', label: 'Ideal Network Start' },
        { value: 'PUBLIC', label: 'Proof of Work Repos' }
      ],
      rows: [
        {
          code: 'MISSTEP 03 // TIMING',
          title: 'Waiting Until Graduation Month to Network',
          tag: 'TIMING BUG',
          tagBg: 'bg-pink',
          accent: '#FF5793',
          desc: 'Start 15-minute informational coffee chats in Semester 1 when curiosity is genuine and zero visa pressure exists.'
        },
        {
          code: 'MISSTEP 04 // INVISIBILITY',
          title: 'Grinding in Silence Without Public Proof',
          tag: 'VISIBILITY',
          tagBg: 'bg-teal',
          accent: '#38D8C4',
          desc: 'Write short architecture notes, publish GitHub tools, and share experiment learnings so hiring leads recognize your craft.'
        },
        {
          code: 'FIX // MINDSET',
          title: 'Treat Rejections Like Post-Mortems',
          tag: 'ITERATION',
          tagBg: 'bg-yellow',
          accent: '#377AF5',
          desc: 'Every silence highlights a CV clarity or domain gap—inspect, patch, and deploy an improved version.'
        }
      ],
      quote: 'Public proof-of-work outranks any resume bullet. When managers see your architecture live, interviews feel like peer chats.'
    },
    slide4: {
      topTag: 'FINAL RETROSPECTIVE',
      badge: 'EPISODE 05 // 4-YEAR PLAYBOOK',
      title: '4 PIECES OF ADVICE TO 2021 ARUN',
      subtitle: 'What I wish someone handed me before boarding that one-way flight from India to Europe:',
      tips: [
        {
          num: '01',
          accent: 'bg-pink',
          title: 'Learn Observability & Ops Early',
          desc: 'Engineers who keep production systems observable, automated, and reliable are always indispensable.'
        },
        {
          num: '02',
          accent: 'bg-teal',
          title: 'Send 5 Surgical Applications',
          desc: 'Mirror exact tech stack terms and explain the specific problem you can solve for that team.'
        },
        {
          num: '03',
          accent: 'bg-yellow',
          title: 'Document Everything Publicly',
          desc: 'Turn thesis experiments and bug fixes into public portfolio write-ups and LinkedIn diagrams.'
        },
        {
          num: '04',
          accent: 'bg-blue',
          title: 'Play the Long European Game',
          desc: 'Compound reliability and relationships slowly across MSc study, student jobs, and cross-border moves.'
        }
      ],
      ctaHeadline: 'EXPLORE THE COMPLETE SERIES ON SYSTEMS & SIGNALS FM',
      ctaSub: 'Listen to all 5 career episodes, download slide kits, or connect directly on LinkedIn.'
    }
  },

  // ======================== CATEGORY 2: PLATFORM & OPS ========================
  {
    id: 'episode-06-observability-engineering',
    category: 'technical',
    folder: 'episode-06-observability-engineering',
    pdfName: 'Arun_Jose_Episode_06_Observability_Engineering.pdf',
    epCode: 'EPISODE 06',
    categoryBadge: 'PLATFORM & SRE',
    portraitFile: 'arun-portrait-memphis.jpg',
    portraitCaption: 'ARUN JOSE // PLATFORM ENG',
    coverTheme: 'theme-cream',
    slide2Theme: 'theme-cream',
    slide3Theme: 'theme-yellow',
    coverTitleLine1: 'WHAT A PLATFORM &',
    coverBannerText: 'OBSERVABILITY ENGINEER',
    coverBannerBg: 'bg-yellow',
    coverTitleLine3: 'ACTUALLY DOES DAILY',
    coverQuote:
      'Demystifying distributed logs, time-series metrics, OpenTelemetry traces, and internal developer platforms without corporate buzzwords.',
    chapters: [
      '01 // The 3 Pillars Telemetry Loop',
      '02 // Monitoring vs. True Observability',
      '03 // Eliminating 2 AM Alert Fatigue',
      '04 // 4 Golden-Path Platform Rules'
    ],
    slide2: {
      topTag: 'CONCEPTS',
      badge: 'PART 01 // FOUNDATIONS',
      title: 'MONITORING VS. OBSERVABILITY',
      subtitle: 'Why static dashboards miss unknown failure modes across modern distributed microservices.',
      cards: [
        {
          code: 'PILLAR A // MONITORING',
          title: 'Tells You A Service Is Broken',
          accent: 'bg-teal',
          desc: 'Tracks known thresholds (CPU > 90%, HTTP 500 spikes). It alerts you that something went wrong right now.'
        },
        {
          code: 'PILLAR B // OBSERVABILITY',
          title: 'Lets You Infer Why It Broke',
          accent: 'bg-pink',
          desc: 'High-cardinality traces and structured logs let you interrogate unexpected production states without deploying debug builds.'
        }
      ],
      quote: 'If you only look at telemetry after a production outage hits customers, you do not have observability—you have an autopsy.'
    },
    slide3: {
      topTag: 'SIGNALS & TRACES',
      badge: 'PART 02 // REAL-WORLD SIGNALS',
      title: 'TAMING ALERT FATIGUE & NOISE',
      subtitle: 'Turning 300 noisy Slack notifications into quiet, high-signal SLO alerts tied directly to trace IDs.',
      kpis: [
        { value: 'SLO', label: 'User-Impact Alerts' },
        { value: 'W3C ID', label: 'Cross-Service Trace' },
        { value: 'ZERO', label: 'Noisy Slack Alerts' }
      ],
      rows: [
        {
          code: 'SIGNAL A // SYMPTOMS FIRST',
          title: 'Page on User Latency Degradation, Not CPU Spikes',
          tag: 'ALERTING',
          tagBg: 'bg-pink',
          accent: '#FF5793',
          desc: 'Alert on SLO error budgets rather than single-container spikes so engineers wake up only for real customer pain.'
        },
        {
          code: 'SIGNAL B // TRACE CORRELATION',
          title: 'Inject TraceContext Across Gateways & Queues',
          tag: 'OPENTELEMETRY',
          tagBg: 'bg-teal',
          accent: '#38D8C4',
          desc: 'Passing a unified Trace ID across APIs, Kafka workers, and DB calls surfaces exact bottlenecks in 2 clicks.'
        },
        {
          code: 'SIGNAL C // SELF-SERVICE',
          title: 'Make Good Telemetry Zero-Config',
          tag: 'DX PLATFORM',
          tagBg: 'bg-paper',
          accent: '#377AF5',
          desc: 'Standardize base container images so every new microservice ships with structured JSON logs and /health probes automatically.'
        }
      ],
      quote: 'Great telemetry is quiet: it interrupts humans only when action matters and points straight to the failing line.'
    },
    slide4: {
      topTag: 'PLATFORM PLAYBOOK',
      badge: 'EPISODE 06 // ACTION PLAYBOOK',
      title: '4 RULES FOR RESILIENT PLATFORMS',
      subtitle: 'Foundational platform engineering habits we apply to keep complex distributed systems observable:',
      tips: [
        {
          num: '01',
          accent: 'bg-pink',
          title: 'Ship Telemetry on Day 1',
          desc: 'Bake health endpoints, latency histograms, and trace headers into project templates from commit zero.'
        },
        {
          num: '02',
          accent: 'bg-teal',
          title: 'Prune Dead Alerts Monthly',
          desc: 'Every alert that required zero human action last month gets deleted or automated into a self-heal hook.'
        },
        {
          num: '03',
          accent: 'bg-yellow',
          title: 'Correlate Deploy Markers',
          desc: 'Overlay Git release SHA markers directly onto Grafana charts to spot regressions instantly.'
        },
        {
          num: '04',
          accent: 'bg-blue',
          title: 'Treat Internal Devs as Users',
          desc: 'Build golden-path CI templates that make the right, observable deployment path the easiest one.'
        }
      ],
      ctaHeadline: 'LISTEN TO EPISODE 06 ON SYSTEMS & SIGNALS FM',
      ctaSub: 'Practical Prometheus, OpenTelemetry, Grafana, and industrial platform monitoring architectures.'
    }
  },

  {
    id: 'episode-07-eliminating-engineering-toil',
    category: 'technical',
    folder: 'episode-07-eliminating-engineering-toil',
    pdfName: 'Arun_Jose_Episode_07_Eliminating_Toil.pdf',
    epCode: 'EPISODE 07',
    categoryBadge: 'DEVOPS AUTOMATION',
    portraitFile: 'arun-portrait-memphis-laugh.jpg',
    portraitCaption: 'ARUN JOSE // AUTOMATION',
    coverTheme: 'theme-cream',
    slide2Theme: 'theme-teal',
    slide3Theme: 'theme-cream',
    coverTitleLine1: 'ELIMINATING TOIL:',
    coverBannerText: 'WHEN TO AUTOMATE',
    coverBannerBg: 'bg-pink',
    coverTitleLine3: 'VS. DO IT MANUALLY',
    coverQuote:
      'Applying the Google SRE Rule of Three to spot sneaky manual bottlenecks, dodge brittle bash scripts, and ship high-leverage developer tools.',
    chapters: [
      '01 // The SRE Rule of Three Pipeline',
      '02 // How 15 Min/Day Burns 650 Hrs/Yr',
      '03 // Dodging the Fragile Script Trap',
      '04 // 4 High-ROI Automations to Build First'
    ],
    slide2: {
      topTag: 'TOIL DIAGNOSTICS',
      badge: 'PART 01 // IDENTIFYING TOIL',
      title: 'SPOTTING SILENT ENGINEERING TOIL',
      subtitle: 'Toil is manual, repetitive, automatable ops work that grows linearly as your systems scale.',
      cards: [
        {
          code: 'TRAP A // LINEAR DRAIN',
          title: 'Manual Checks Scale Linearly',
          accent: 'bg-pink',
          desc: 'Rotating certs or clicking cloud UIs takes 15 min—until 10 services multiply it into 650+ burned engineering hours per year.'
        },
        {
          code: 'TRAP B // BANDWIDTH TAX',
          title: 'Interrupt-Driven Context Loss',
          accent: 'bg-yellow',
          desc: 'Ad-hoc Slack ops requests shatter deep architectural focus and pull product engineers into firefighting loops.'
        }
      ],
      quote: 'Humans should solve novel architecture problems—never perform rote clicks a deterministic pipeline handles cleanly.'
    },
    slide3: {
      topTag: 'AUTOMATION ROI',
      badge: 'PART 02 // EXECUTION DISCIPLINE',
      title: 'DODGING OVER-ENGINEERING & FRAGILE SCRIPTS',
      subtitle: 'Automating too early wastes 40 hours; automating poorly creates an even noisier monster.',
      kpis: [
        { value: '1X', label: 'Manual Learning Run' },
        { value: '2X', label: 'Markdown Runbook' },
        { value: '3X+', label: 'Tested CI Pipeline' }
      ],
      rows: [
        {
          code: 'RULE A // WAIT FOR RUN #3',
          title: 'Never Script A One-Off Edge Task',
          tag: 'ROI FIRST',
          tagBg: 'bg-yellow',
          accent: '#38D8C4',
          desc: 'Execute once to find surprises, write a runbook on run two, and only automate on recurrence three.'
        },
        {
          code: 'RULE B // STRONGLY TYPED OPS',
          title: 'Replace 500-Line Fragile Bash with Python / TS',
          tag: 'RELIABILITY',
          tagBg: 'bg-pink',
          accent: '#FF5793',
          desc: 'Silent shell errors create invisible corruption. Write typed scripts with unit tests, retries, and clean error reporting.'
        },
        {
          code: 'RULE C // IDEMPOTENCY',
          title: 'Safe-to-Re-Run Under Partial Failure',
          tag: 'SAFE OPS',
          tagBg: 'bg-teal',
          accent: '#377AF5',
          desc: 'Design every automation workflow so hitting Retry after a network glitch converges safely.'
        }
      ],
      quote: 'An automation tool is only as trustworthy as its failure handling: if it fails silently, it multiplies toil.'
    },
    slide4: {
      topTag: 'DEV PRODUCTIVITY',
      badge: 'EPISODE 07 // HIGH-ROI TOOLS',
      title: '4 TOOLS THAT PAY OFF IMMEDIATELY',
      subtitle: 'Start with these 4 developer-experience automations before touching exotic internal tooling:',
      tips: [
        {
          num: '01',
          accent: 'bg-pink',
          title: '1-Command Local Dev Spin-Up',
          desc: 'Use <code>docker compose up</code> or Devcontainers so new engineers onboard in 10 min, not 3 days.'
        },
        {
          num: '02',
          accent: 'bg-teal',
          title: 'Ephemeral PR Preview URLs',
          desc: 'Auto-deploy PR branches so PMs & reviewers test UI changes without checking out local git.'
        },
        {
          num: '03',
          accent: 'bg-yellow',
          title: 'Deterministic Release Notes',
          desc: 'Generate changelogs, version bumps, and artifact checksums straight from CI merge commits.'
        },
        {
          num: '04',
          accent: 'bg-blue',
          title: 'Self-Service Schema Migrations',
          desc: 'Lint, dry-run, and validate DB migrations inside PR checks before hitting staging clusters.'
        }
      ],
      ctaHeadline: 'LISTEN TO EPISODE 07 ON SYSTEMS & SIGNALS FM',
      ctaSub: 'Practical toil audits, pitching automation sprints to leads, and DevOps reliability metrics.'
    }
  },

  // ======================== CATEGORY 3: AI & GRAPHS ========================
  {
    id: 'episode-10-vector-search-vs-knowledge-graphs',
    category: 'technical',
    folder: 'episode-10-vector-search-vs-knowledge-graphs',
    pdfName: 'Arun_Jose_Episode_10_Vector_vs_Knowledge_Graphs.pdf',
    epCode: 'EPISODE 10',
    categoryBadge: 'APPLIED AI & RAG',
    portraitFile: 'arun-portrait-memphis-smile.jpg',
    portraitCaption: 'ARUN JOSE // HYBRID AI',
    coverTheme: 'theme-cream',
    slide2Theme: 'theme-cream',
    slide3Theme: 'theme-yellow',
    coverTitleLine1: 'WHY VECTOR SEARCH FAILS:',
    coverBannerText: 'HYBRID GRAPHRAG',
    coverBannerBg: 'bg-teal',
    coverTitleLine3: '& KNOWLEDGE GRAPHS',
    coverQuote:
      'Why semantic vector vibes miss multi-hop compliance dependencies, and how property graphs ground enterprise AI with traceable truth.',
    chapters: [
      '01 // Hybrid RAG + Graph Architecture',
      '02 // Vector Embeddings vs. Structural Truth',
      '03 // Multi-Hop Traversal & Rank Fusion',
      '04 // 4 Steps to Start with Knowledge Graphs'
    ],
    slide2: {
      topTag: 'VECTOR LIMITS',
      badge: 'PART 01 // THE BLINDSPOT',
      title: 'EMBEDDINGS ARE "SEMANTIC VIBES"',
      subtitle: 'Cosine similarity matches text that sounds related, not entities connected by explicit rules.',
      cards: [
        {
          code: 'GAP A // MULTI-HOP',
          title: 'Broken Dependency Chains',
          accent: 'bg-pink',
          desc: 'Answering regulatory or architectural queries requires hopping Doc A -> Spec B -> Constraint C. Top-K chunks miss linking nodes.'
        },
        {
          code: 'GAP B // COMPLIANCE',
          title: 'Auditors Demand Provenance',
          accent: 'bg-teal',
          desc: 'In export control or safety engineering, probabilistic guesses fail. Teams need explicit, traceable citation chains.'
        }
      ],
      quote: 'Vector databases retrieve related paragraphs. Knowledge Graphs retrieve verified facts and relational paths.'
    },
    slide3: {
      topTag: 'HYBRID FUSION',
      badge: 'PART 02 // ARCHITECTURE',
      title: 'UNITING VECTORS & SYMBOLIC GRAPHS',
      subtitle: 'How Reciprocal Rank Fusion and 2-hop graph neighborhoods anchor modern LLMs cleanly.',
      kpis: [
        { value: '-70%', label: 'Hallucination Drop' },
        { value: '2-HOP', label: 'Subgraph Context' },
        { value: '100%', label: 'Auditable Citations' }
      ],
      rows: [
        {
          code: 'ENGINE A // SUBGRAPH EXPANSION',
          title: 'Resolve Entities & Walk Neighborhood Edges',
          tag: 'TRAVERSAL',
          tagBg: 'bg-pink',
          accent: '#FF5793',
          desc: 'Extract named technical terms from the query, match graph nodes, and inject 1–2 hop structural rules into context.'
        },
        {
          code: 'ENGINE B // RANK FUSION (RRF)',
          title: 'Fuse BM25 Exact Terms + Vectors + Graph Score',
          tag: 'HYBRID RANK',
          tagBg: 'bg-teal',
          accent: '#38D8C4',
          desc: 'Combining sparse codes, dense embeddings, and structural graph distance yields resilient retrieval precision.'
        },
        {
          code: 'ENGINE C // NEURO-SYMBOLIC',
          title: 'Deterministic Guardrails Wrap LLM Generation',
          tag: 'VERIFIABLE AI',
          tagBg: 'bg-paper',
          accent: '#377AF5',
          desc: 'Every generated compliance statement validates against explicit policy rules before reaching the engineer.'
        }
      ],
      quote: 'The future of reliable enterprise AI is not huge prompts—it is structured neuro-symbolic grounding.'
    },
    slide4: {
      topTag: 'AI PLAYBOOK',
      badge: 'EPISODE 10 // BUILDER GUIDE',
      title: '4 STEPS TO START WITH GRAPHRAG',
      subtitle: 'Start small and add graph rigor to your AI stack in a single weekend:',
      tips: [
        {
          num: '01',
          accent: 'bg-pink',
          title: 'Model 3 Core Node Types First',
          desc: 'Use Neo4j, Memgraph, or NetworkX with 3 clean entity schemas before ingesting massive PDFs.'
        },
        {
          num: '02',
          accent: 'bg-teal',
          title: 'Keep Dense Vectors for Recall',
          desc: 'Never abandon vector search—use it for broad semantic entry, then traverse graph edges for accuracy.'
        },
        {
          num: '03',
          accent: 'bg-yellow',
          title: 'Enforce Citation Provenance',
          desc: 'Store source section IDs on every graph edge so answers link straight back to official clauses.'
        },
        {
          num: '04',
          accent: 'bg-blue',
          title: 'Inspect My Thesis Explorer',
          desc: 'Test interactive KG filtering and RAG nodes live at iamarunjose.github.io/portfolio/research.'
        }
      ],
      ctaHeadline: 'LISTEN TO EPISODE 10 ON SYSTEMS & SIGNALS FM',
      ctaSub: 'Full Cypher modeling tips, thesis evaluation benchmarks, and compliance graph architectures.'
    }
  },

  {
    id: 'episode-13-codebase-intelligence-ast',
    category: 'technical',
    folder: 'episode-13-codebase-intelligence-ast',
    pdfName: 'Arun_Jose_Episode_13_Codebase_Intelligence_AST.pdf',
    epCode: 'EPISODE 13',
    categoryBadge: 'SOFTWARE INTELLIGENCE',
    portraitFile: 'arun-portrait-memphis-sunglasses.jpg',
    portraitCaption: 'ARUN JOSE // CODE GRAPHS',
    coverTheme: 'theme-cream',
    slide2Theme: 'theme-teal',
    slide3Theme: 'theme-cream',
    coverTitleLine1: 'CODEBASE INTELLIGENCE:',
    coverBannerText: 'REPOS AS GRAPHS',
    coverBannerBg: 'bg-yellow',
    coverTitleLine3: 'ASTs FOR AI AGENTS',
    coverQuote:
      'Why dumping 100 source files into huge LLM prompts breaks refactoring, and how Tree-Sitter AST graphs give coding agents structural memory.',
    chapters: [
      '01 // Repo -> Tree-Sitter AST -> Graph',
      '02 // Why 1M-Token Context Windows Fumble',
      '03 // Extracting Call & Type Edges',
      '04 // 4 Immediate Code-Graph Workflows'
    ],
    slide2: {
      topTag: 'CONTEXT LIMITS',
      badge: 'PART 01 // PROMPT BLINDNESS',
      title: 'THE LIMIT OF NAIVE CONTEXT WINDOWS',
      subtitle: 'Even with massive 1M token prompts, flat file dumps miss cross-module side effects.',
      cards: [
        {
          code: 'FLAW A // ATTN DRIFT',
          title: 'Needle-in-a-Haystack Degradation',
          accent: 'bg-pink',
          desc: 'Stuffing 80 source files drops recall on middle type contracts, causing subtle broken imports during multi-file edits.'
        },
        {
          code: 'FLAW B // FLAT TEXT',
          title: 'Code Is A Graph, Not Prose',
          accent: 'bg-yellow',
          desc: 'Repositories are bound by AST imports, interfaces, and call trees. Treating code as unlinked text erases architecture.'
        }
      ],
      quote: 'Never feed an AI coding agent brute-force token volume—feed it the exact dependency subgraph touched by your change.'
    },
    slide3: {
      topTag: 'AST ARCHITECTURE',
      badge: 'PART 02 // GRAPH EXTRACTION',
      title: 'HOW AN AST REPO GRAPH WORKS',
      subtitle: 'Parsing TypeScript & Python repositories deterministically into nodes, signatures, and call edges.',
      kpis: [
        { value: '-85%', label: 'Context Token Cost' },
        { value: '98%', label: 'Build Pass Rate' },
        { value: '0-HOP', label: 'Blast Radius Map' }
      ],
      rows: [
        {
          code: 'STEP A // SYMBOL NODES',
          title: 'Index Functions, Classes & Interfaces with Line Ranges',
          tag: 'TREE-SITTER',
          tagBg: 'bg-teal',
          accent: '#38D8C4',
          desc: 'Every exported symbol becomes an addressable graph node stamped with file coordinates and clean type signatures.'
        },
        {
          code: 'STEP B // DIRECTIONAL EDGES',
          title: 'Map IMPORTS, CALLS & IMPLEMENTS Across Modules',
          tag: 'DEPENDENCIES',
          tagBg: 'bg-pink',
          accent: '#FF5793',
          desc: 'Modifying a core database helper instantly highlights all 14 downstream API endpoints calling it.'
        },
        {
          code: 'STEP C // SURGICAL FETCH',
          title: 'Query Only Affected Callers Before Refactoring',
          tag: 'AGENT MEMORY',
          tagBg: 'bg-yellow',
          accent: '#377AF5',
          desc: 'Agents retrieve precise symbol slices instead of blind directory scans, cutting latency and hallucinations.'
        }
      ],
      quote: 'AST graphs allow coding agents to navigate software the way senior architects do: tracing exact call boundaries.'
    },
    slide4: {
      topTag: 'AGENT PLAYBOOK',
      badge: 'EPISODE 13 // WORKFLOWS',
      title: '4 CODE GRAPH WORKFLOWS TODAY',
      subtitle: 'Practical ways developer tooling & AI teams use repository knowledge graphs right now:',
      tips: [
        {
          num: '01',
          accent: 'bg-pink',
          title: 'Automated PR Blast Radius',
          desc: 'Flag downstream modules & tests impacted by an interface edit directly inside GitHub PR checks.'
        },
        {
          num: '02',
          accent: 'bg-teal',
          title: 'Zero-Bloat Agent Retrieval',
          desc: 'Give coding assistants exact callers & callees to trim prompt tokens by up to 85% cleanly.'
        },
        {
          num: '03',
          accent: 'bg-yellow',
          title: 'Dead Code & Cycle Detection',
          desc: 'Query unreferenced exports and circular module dependencies programmatically across monorepos.'
        },
        {
          num: '04',
          accent: 'bg-blue',
          title: 'Live Onboarding Architecture Maps',
          desc: 'Auto-generate interactive subsystem diagrams straight from source code instead of stale wikis.'
        }
      ],
      ctaHeadline: 'LISTEN TO EPISODE 13 ON SYSTEMS & SIGNALS FM',
      ctaSub: 'Tree-Sitter parsing patterns, graph schemas, and Code Intelligence Lab previews.'
    }
  }
];

/**
 * Renders a complete 4-page magazine carousel for any episode in ALL_EPISODES
 */
export function renderEpisodeSlides(ep) {
  const portraitUri = loadPortraitDataUri(ep.portraitFile);
  const diagram = EPISODE_DIAGRAMS[ep.id];

  // SLIDE 1: Magazine Cover with Portrait + Cassette Deck + Chapters
  const slide1 = `
    <section class="slide ${ep.coverTheme}">
      <div class="top-bar">
        <span class="top-bar-left">${ICONS.cassette}<span>FM.86 // SYSTEMS &amp; SIGNALS PODCAST</span></span>
        <span class="top-bar-badge bg-pink" style="color: var(--ink);">${ep.epCode} // ${ep.categoryBadge}</span>
      </div>

      ${renderCornerDecos(ep.coverTheme)}

      <div class="page-content">
        <!-- Identity Row -->
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px;">
          <div style="display: flex; align-items: center; gap: 14px;">
            <div style="width: 58px; height: 58px; background: var(--yellow); border: 4px solid var(--ink); box-shadow: 5px 5px 0px var(--pink); display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 900; font-size: 28px;">
              AJ
            </div>
            <div>
              <div style="font-family: var(--font-display); font-weight: 900; font-size: 22px; text-transform: uppercase;">ARUN JOSE</div>
              <div style="font-family: var(--font-mono); font-weight: 700; font-size: 13.5px; color: #333;">SOFTWARE ENGINEER @ SIEMENS ENERGY (DK)</div>
            </div>
          </div>
          <div style="display: flex; gap: 10px;">
            <span class="memphis-label bg-yellow" style="font-size: 13px; padding: 5px 12px; transform: rotate(-2deg);">
              ${ICONS.mic} <span>PODCAST GUIDE</span>
            </span>
            <span class="memphis-label bg-teal" style="font-size: 13px; padding: 5px 12px; transform: rotate(1.5deg);">4-PAGE DECK</span>
          </div>
        </div>

        <!-- Giant Layered Title + Quote Box -->
        <div>
          <h1 class="display-title title-cream" style="font-size: 56px; margin-bottom: 10px;">
            ${ep.coverTitleLine1}<br />
            <span class="title-banner-pill ${ep.coverBannerBg}">${ep.coverBannerText}</span><br />
            ${ep.coverTitleLine3}
          </h1>
          <div class="quote-card" style="margin-top: 16px; border-left: 12px solid var(--pink); padding: 18px 24px;">
            <p style="font-size: 20px; font-weight: 700; line-height: 1.38; color: var(--ink);">
              ${ep.coverQuote}
            </p>
          </div>
        </div>

        <!-- Centerpiece Retro OS Workstation Window -->
        <div class="os-window">
          <div class="window-bar bg-blue">
            <div class="dots">
              <span class="dot bg-yellow"></span>
              <span class="dot bg-pink"></span>
              <span class="dot bg-teal"></span>
              <span style="margin-left: 8px;">BROADCAST_86 // ${ep.epCode}_SHOW_NOTES.SYS</span>
            </div>
            <span class="window-tag">STEREO ON AIR</span>
          </div>
          <div style="padding: 20px; background: var(--bg); display: grid; grid-template-columns: 270px 1fr; gap: 20px; align-items: stretch;">
            ${renderPortraitWindow(portraitUri, `${ep.epCode.replace(' ', '_')}.BMP`, ep.portraitCaption, 'var(--pink)')}
            <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 14px;">
              ${renderCassetteTapeSvg(`${ep.epCode} // SIDE A`, 'SYSTEMS & SIGNALS FM')}
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                ${ep.chapters
                  .map(
                    (ch, idx) => `
                  <div style="background: var(--paper); border: 2.5px solid var(--ink); box-shadow: 3px 3px 0px var(--ink); padding: 9px 12px; font-family: var(--font-mono); font-size: 13px; font-weight: 700; color: var(--ink); border-left: 7px solid ${
                    idx === 0 ? '#FF5793' : idx === 1 ? '#38D8C4' : idx === 2 ? '#FFDE43' : '#377AF5'
                  };">
                    ${ch}
                  </div>`
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>

        <!-- Swipe Callout Strip -->
        <div class="card bg-pink" style="padding: 16px 26px; display: flex; align-items: center; justify-content: space-between;">
          <span style="font-family: var(--font-display); font-weight: 900; font-size: 20px; text-transform: uppercase; color: var(--ink);">
            ${ep.epCode} // 4-PAGE VISUAL PLAYBOOK &amp; INFOGRAPHICS
          </span>
          <span style="display: inline-flex; align-items: center; gap: 8px; background: var(--yellow); border: 3px solid var(--ink); padding: 6px 16px; font-family: var(--font-mono); font-weight: 700; font-size: 14px; box-shadow: 4px 4px 0px var(--ink);">
            <span>SWIPE FOR DIAGRAM</span> ${ICONS.arrowRight}
          </span>
        </div>
      </div>

      <div class="bottom-bar bottom-yellow">
        <span>${ep.epCode} // ARUN JOSE • SYSTEMS &amp; SIGNALS FM</span>
        <span>[SLIDE 01 / 04]</span>
      </div>
    </section>
  `;

  // SLIDE 2: Infographic / Diagram + Insight Grid (2 or 3 cards)
  const slide2TitleClass = ep.slide2Theme === 'theme-teal' ? 'title-teal' : 'title-cream';
  const gridClass = ep.slide2.cards.length === 3 ? 'insight-grid-3' : 'insight-grid-2';

  const slide2 = `
    <section class="slide ${ep.slide2Theme}">
      <div class="top-bar">
        <span class="top-bar-left">${ICONS.graph}<span>${ep.epCode} // PART 01 TRACE &amp; INFOGRAPHIC</span></span>
        <span class="top-bar-badge bg-yellow" style="color: var(--ink);">${ep.slide2.topTag}</span>
      </div>

      ${renderCornerDecos(ep.slide2Theme)}

      <div class="page-content">
        <div>
          <span class="memphis-label bg-yellow" style="transform: rotate(-1.5deg);">${ep.slide2.badge}</span>
          <h2 class="display-title ${slide2TitleClass}" style="font-size: 46px; margin-top: 12px;">
            ${ep.slide2.title}
          </h2>
          <p style="font-size: 18px; font-weight: 700; margin-top: 8px; color: var(--ink);">
            ${ep.slide2.subtitle}
          </p>
        </div>

        <!-- Custom Episode Infographic OS Window -->
        <div class="os-window">
          <div class="window-bar bg-blue">
            <div class="dots">
              <span class="dot bg-yellow"></span>
              <span class="dot bg-pink"></span>
              <span class="dot bg-teal"></span>
              <span style="margin-left: 8px;">${diagram.file}</span>
            </div>
            <span class="window-tag">${diagram.tag}</span>
          </div>
          <div style="padding: 16px 20px; background: var(--bg);">
            ${diagram.svg}
          </div>
        </div>

        <!-- Structured Insights Grid -->
        <div class="${gridClass}">
          ${ep.slide2.cards
            .map(
              (c) => `
            <div class="insight-card" style="border-top: 9px solid ${
              c.accent === 'bg-pink'
                ? '#FF5793'
                : c.accent === 'bg-teal'
                  ? '#38D8C4'
                  : c.accent === 'bg-blue'
                    ? '#377AF5'
                    : '#FFDE43'
            };">
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
                <span style="font-family: var(--font-mono); font-size: 12.5px; font-weight: 700; color: var(--ink); background: var(--bg); padding: 3px 8px; border: 2px solid var(--ink);">
                  ${c.code}
                </span>
              </div>
              <div style="font-family: var(--font-display); font-size: 19px; text-transform: uppercase; line-height: 1.15; color: var(--ink);">
                ${c.title}
              </div>
              <p style="font-size: 15.5px; line-height: 1.44; color: #222; font-weight: 500;">
                ${c.desc}
              </p>
            </div>`
            )
            .join('')}
        </div>

        <!-- Host Log Note -->
        <div class="quote-card" style="border-left: 12px solid var(--ink); padding: 16px 22px;">
          <div style="font-family: var(--font-mono); font-size: 12.5px; font-weight: 700; color: var(--blue); text-transform: uppercase;">
            // HOST FIELD NOTE:
          </div>
          <div style="font-family: var(--font-sans); font-size: 17px; font-weight: 700; color: var(--ink); margin-top: 4px; line-height: 1.38;">
            “${ep.slide2.quote}”
          </div>
        </div>
      </div>

      <div class="bottom-bar ${ep.slide2Theme === 'theme-teal' ? 'bottom-yellow' : 'bottom-teal'}">
        <span>${ep.epCode} // ${ep.slide2.topTag}</span>
        <span>[SLIDE 02 / 04]</span>
      </div>
    </section>
  `;

  // SLIDE 3: Reality Check + KPI Strip + 3-Row Timeline Stack
  const slide3TitleClass = ep.slide3Theme === 'theme-yellow' ? 'title-yellow' : 'title-cream';

  const slide3 = `
    <section class="slide ${ep.slide3Theme}">
      <div class="top-bar">
        <span class="top-bar-left">${ICONS.bolt}<span>${ep.epCode} // PART 02 REALITY CHECK</span></span>
        <span class="top-bar-badge bg-teal" style="color: var(--ink);">${ep.slide3.topTag}</span>
      </div>

      ${renderCornerDecos(ep.slide3Theme)}

      <div class="page-content">
        <div>
          <span class="memphis-label bg-pink" style="transform: rotate(1deg);">${ep.slide3.badge}</span>
          <h2 class="display-title ${slide3TitleClass}" style="font-size: 46px; margin-top: 12px;">
            ${ep.slide3.title}
          </h2>
          <p style="font-size: 18px; font-weight: 700; margin-top: 8px; color: var(--ink);">
            ${ep.slide3.subtitle}
          </p>
        </div>

        <!-- 3-Column Telemetry KPI Strip -->
        <div class="kpi-strip">
          ${ep.slide3.kpis
            .map(
              (k) => `
            <div class="kpi-card">
              <div class="kpi-value">${k.value}</div>
              <div class="kpi-label">${k.label}</div>
            </div>`
            )
            .join('')}
        </div>

        <!-- 3 Horizontal Retro Timeline Rows -->
        <div class="timeline-stack">
          ${ep.slide3.rows
            .map(
              (r) => `
            <div class="timeline-card" style="border-left: 14px solid ${r.accent};">
              <div style="flex: 1;">
                <div style="font-family: var(--font-mono); font-size: 13px; font-weight: 700; color: var(--blue);">
                  ${r.code}
                </div>
                <div style="font-family: var(--font-display); font-weight: 900; font-size: 21px; text-transform: uppercase; margin-top: 3px; line-height: 1.15; color: var(--ink);">
                  ${r.title}
                </div>
                <p style="font-size: 15.5px; line-height: 1.42; margin-top: 6px; color: #222; font-weight: 500;">
                  ${r.desc}
                </p>
              </div>
              <span class="memphis-label ${r.tagBg}" style="font-size: 12.5px; padding: 5px 12px; white-space: nowrap; box-shadow: 3px 3px 0px var(--ink);">
                ${r.tag}
              </span>
            </div>`
            )
            .join('')}
        </div>

        <!-- Takeaway Strip -->
        <div class="quote-card" style="border-left: 12px solid var(--pink); padding: 16px 22px;">
          <div style="font-family: var(--font-mono); font-size: 12.5px; font-weight: 700; color: var(--ink); text-transform: uppercase;">
            // KEY TAKEAWAY:
          </div>
          <div style="font-family: var(--font-sans); font-size: 17px; font-weight: 700; color: var(--ink); margin-top: 4px; line-height: 1.38;">
            “${ep.slide3.quote}”
          </div>
        </div>
      </div>

      <div class="bottom-bar bottom-paper">
        <span>${ep.epCode} // ${ep.slide3.topTag}</span>
        <span>[SLIDE 03 / 04]</span>
      </div>
    </section>
  `;

  // SLIDE 4: Action Playbook (2x2 Grid OS Window) + Audio Waveform + Closing CTA
  const slide4 = `
    <section class="slide theme-pink">
      <div class="top-bar">
        <span class="top-bar-left">${ICONS.check}<span>${ep.epCode} // ACTION PLAYBOOK &amp; LISTEN</span></span>
        <span class="top-bar-badge bg-yellow" style="color: var(--ink);">${ep.slide4.topTag}</span>
      </div>

      ${renderCornerDecos('pink')}

      <div class="page-content">
        <div>
          <span class="memphis-label bg-yellow" style="transform: rotate(-1.5deg);">${ep.slide4.badge}</span>
          <h2 class="display-title title-pink" style="font-size: 48px; margin-top: 12px;">
            ${ep.slide4.title}
          </h2>
          <div class="card bg-paper" style="margin-top: 12px; padding: 10px 16px; border-width: 3px; box-shadow: 4px 4px 0px var(--ink); width: fit-content;">
            <p style="font-size: 16px; font-weight: 700; color: var(--ink);">
              ${ep.slide4.subtitle}
            </p>
          </div>
        </div>

        <!-- 2x2 Action Checklist OS Window -->
        <div class="os-window">
          <div class="window-bar bg-teal">
            <div class="dots">
              <span class="dot bg-yellow"></span>
              <span class="dot bg-pink"></span>
              <span class="dot bg-paper"></span>
              <span style="margin-left: 8px;">ACTION_PLAYBOOK.TXT // ${ep.epCode}</span>
            </div>
            <span class="window-tag">4 STEPS</span>
          </div>
          <div style="padding: 18px; background: var(--bg); display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
            ${ep.slide4.tips
              .map(
                (t) => `
              <div style="background: var(--paper); border: 3px solid var(--ink); box-shadow: 4px 4px 0px var(--ink); padding: 15px 18px; display: flex; flex-direction: column; gap: 6px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                  <span class="${t.accent}" style="font-family: var(--font-mono); font-weight: 700; font-size: 13px; padding: 3px 9px; border: 2px solid var(--ink); color: ${
                    t.accent === 'bg-blue' ? '#FFFFFF' : '#171717'
                  };">
                    ${t.num}
                  </span>
                  <div style="font-family: var(--font-display); font-size: 16.5px; text-transform: uppercase; line-height: 1.15; color: var(--ink);">
                    ${t.title}
                  </div>
                </div>
                <p style="font-size: 14.5px; line-height: 1.4; color: #222; font-weight: 500;">
                  ${t.desc}
                </p>
              </div>`
              )
              .join('')}
          </div>
        </div>

        <!-- Studio Waveform Strip -->
        ${renderAudioWaveformBar(`${ep.epCode} // SYSTEMS & SIGNALS FM BROADCAST`)}

        <!-- Yellow Closing CTA Card -->
        ${renderClosingCta({
          epBadge: `${ep.epCode} FULL AUDIO & NOTES`,
          headline: ep.slide4.ctaHeadline,
          subtitle: ep.slide4.ctaSub,
          urlText: 'iamarunjose.github.io/portfolio/media',
          portraitDataUri: portraitUri
        })}
      </div>

      <div class="bottom-bar bottom-yellow">
        <span>${ep.epCode} // SAVE &amp; SHARE ON LINKEDIN</span>
        <span>[SLIDE 04 / 04 // END OF TRANSMISSION]</span>
      </div>
    </section>
  `;

  return [slide1, slide2, slide3, slide4];
}

export function generateCategoryCarousels(targetCategory, { copyArtifactsPrefix = false } = {}) {
  const baseOutDir = path.resolve('public/podcast-carousels');
  const subset = ALL_EPISODES.filter((ep) => ep.category === targetCategory);

  for (const ep of subset) {
    const outDir = path.join(baseOutDir, ep.folder);
    const slidesHtml = renderEpisodeSlides(ep);
    renderCarouselBundle({
      outDir,
      pdfName: ep.pdfName,
      title: `${ep.epCode} — ${ep.coverTitleLine1} ${ep.coverBannerText}`,
      slidesHtml,
      artifactPrefix: copyArtifactsPrefix ? ep.folder : null,
      copyPdfToArtifacts: true
    });
  }
}
