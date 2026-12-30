import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import {
  CHROME_PATH,
  ARTIFACT_DIR,
  SHARED_GOOGLE_FONTS_LINK
} from './lib/memphis-pdf-kit.mjs';

const resumePath = path.resolve('src/data/resume.json');
const coverLetterPath = path.resolve('applications/siemens-energy-ai-context-engineer-fpa/cover-letter.json');

const resume = JSON.parse(fs.readFileSync(resumePath, 'utf8'));
const cl = JSON.parse(fs.readFileSync(coverLetterPath, 'utf8'));

const SCRATCH_DIR = path.join(ARTIFACT_DIR, 'scratch');

function esc(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function accentHeaderStyle(accent) {
  switch (accent) {
    case 'pink':
      return 'background: #FF5793; color: #171717;';
    case 'teal':
      return 'background: #38D8C4; color: #171717;';
    case 'yellow':
      return 'background: #FFDE43; color: #171717;';
    case 'ink':
      return 'background: #171717; color: #FFDE43;';
    case 'cream':
    default:
      return 'background: #FFF7E8; color: #171717;';
  }
}

function chipBgHex(accent) {
  switch (accent) {
    case 'teal':
      return '#38D8C4';
    case 'pink':
      return '#FF5793';
    case 'yellow':
    default:
      return '#FFDE43';
  }
}

const css = `
  @page {
    size: 794px 1123px;
    margin: 0;
  }
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  html, body {
    width: 794px;
    height: 1123px;
    overflow: hidden;
    background: #FFF7E8;
    color: #171717;
    font-family: 'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .cl-page {
    width: 794px;
    height: 1123px;
    padding: 22px 30px;
    background-color: #FFF7E8;
    background-image:
      linear-gradient(to right, rgba(23, 23, 23, 0.065) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(23, 23, 23, 0.065) 1px, transparent 1px);
    background-size: 28px 28px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 10px;
    overflow: hidden;
    border: none;
  }
  .cl-main {
    display: flex;
    flex-direction: column;
    gap: 11px;
  }
  .cv-hero {
    background: #FFDE43;
    border: 3px solid #171717;
    box-shadow: 5px 5px 0px #171717;
    padding: 11px 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    flex-shrink: 0;
  }
  .cv-pill {
    display: inline-block;
    font-family: 'Space Mono', Consolas, monospace;
    font-size: 9.2px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    padding: 2.5px 8px;
    border: 2px solid #171717;
    box-shadow: 2px 2px 0px #171717;
  }
  .cv-name {
    font-family: 'Archivo Black', 'Arial Black', sans-serif;
    font-weight: 900;
    font-size: 27px;
    line-height: 1.02;
    text-transform: uppercase;
    color: #171717;
    text-shadow: 2px 2px 0px #FFFDF9, 4px 4px 0px #FF5793;
    margin-top: 5px;
  }
  .cv-subtitle {
    font-family: 'Space Mono', Consolas, monospace;
    font-size: 10.2px;
    font-weight: 700;
    color: #171717;
    background: #FFFDF9;
    border: 2px solid #171717;
    padding: 3.5px 9px;
    margin-top: 5px;
    display: inline-block;
  }
  .cv-contact-box {
    background: #FFFDF9;
    border: 2.5px solid #171717;
    box-shadow: 4px 4px 0px #171717;
    padding: 9px 13px;
    font-family: 'Space Mono', Consolas, monospace;
    font-size: 9.8px;
    font-weight: 700;
    line-height: 1.6;
    flex-shrink: 0;
  }
  .cv-contact-box a {
    color: #171717;
    text-decoration: underline;
    text-decoration-color: #171717;
    text-underline-offset: 2px;
    text-decoration-thickness: 1.5px;
  }
  .proj-window {
    background: #FFFDF9;
    border: 2.5px solid #171717;
    box-shadow: 4px 4px 0px #171717;
    overflow: hidden;
  }
  .proj-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    padding: 5px 11px;
    border-bottom: 2.5px solid #171717;
    font-family: 'Space Mono', Consolas, monospace;
    font-size: 9.2px;
    font-weight: 700;
    text-transform: uppercase;
  }
  .brief-grid {
    padding: 8px 12px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px 16px;
    font-size: 9.9px;
    line-height: 1.38;
  }
  .brief-item {
    display: flex;
    align-items: baseline;
    gap: 6px;
  }
  .brief-key {
    font-family: 'Space Mono', Consolas, monospace;
    font-size: 8.8px;
    font-weight: 700;
    background: #FFF7E8;
    border: 1.5px solid #171717;
    padding: 1px 5px;
    flex-shrink: 0;
  }
  .brief-val {
    font-weight: 600;
    color: #171717;
  }
  .sec-head {
    display: flex;
    align-items: center;
    gap: 7px;
    border-bottom: 2.5px solid #171717;
    padding-bottom: 3.5px;
    margin-bottom: 7px;
  }
  .sec-num {
    font-family: 'Space Mono', Consolas, monospace;
    font-size: 10px;
    font-weight: 700;
    padding: 2px 7px;
    border: 2px solid #171717;
  }
  .sec-title {
    font-family: 'Archivo Black', 'Arial Black', sans-serif;
    font-size: 13px;
    text-transform: uppercase;
    letter-spacing: -0.01em;
    color: #171717;
  }
  .profile-card {
    background: #FFFDF9;
    border: 2.5px solid #171717;
    border-left: 7px solid #38D8C4;
    box-shadow: 4px 4px 0px #171717;
    padding: 10px 13px;
    font-size: 10.2px;
    font-weight: 500;
    line-height: 1.44;
    color: #171717;
  }
  .salutation {
    font-family: 'Archivo Black', 'Arial Black', sans-serif;
    font-size: 11px;
    text-transform: uppercase;
    color: #171717;
    margin-bottom: 5px;
  }
  .skills-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 9px;
    align-items: stretch;
  }
  .skill-card {
    background: #FFFDF9;
    border: 2.5px solid #171717;
    box-shadow: 4px 4px 0px #171717;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .skill-bar {
    font-family: 'Space Mono', Consolas, monospace;
    font-size: 9.3px;
    font-weight: 700;
    text-transform: uppercase;
    padding: 4.5px 9px;
    border-bottom: 2px solid #171717;
  }
  .skill-body {
    padding: 8px 10px;
    font-size: 9.9px;
    font-weight: 500;
    line-height: 1.42;
    color: #171717;
    flex: 1;
  }
  .exp-card {
    background: #FFFDF9;
    border: 2.5px solid #171717;
    box-shadow: 4px 4px 0px #171717;
    padding: 10px 13px;
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  .closing-p {
    font-size: 10.1px;
    font-weight: 500;
    line-height: 1.43;
    color: #171717;
  }
  .sig-row {
    border-top: 1.5px solid rgba(23, 23, 23, 0.18);
    padding-top: 8px;
    margin-top: 2px;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 12px;
  }
  .sig-signoff {
    font-family: 'Space Mono', Consolas, monospace;
    font-size: 9.4px;
    font-weight: 700;
    color: #171717;
  }
  .sig-name {
    font-family: 'Archivo Black', 'Arial Black', sans-serif;
    font-size: 15px;
    text-transform: uppercase;
    color: #171717;
    margin-top: 2px;
  }
  .sig-sub {
    font-family: 'Space Mono', Consolas, monospace;
    font-size: 9.2px;
    font-weight: 700;
    color: #171717;
    margin-top: 2px;
  }
  .sig-badges {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    align-items: center;
    justify-content: flex-end;
  }
  .kpi-chip {
    font-family: 'Space Mono', Consolas, monospace;
    font-size: 9px;
    font-weight: 700;
    padding: 3px 8px;
    border: 2px solid #171717;
    box-shadow: 2px 2px 0px #171717;
    color: #171717;
    text-transform: uppercase;
  }
  .page-foot {
    background: #171717;
    color: #FFF7E8;
    font-family: 'Space Mono', Consolas, monospace;
    font-size: 9.2px;
    font-weight: 700;
    padding: 6px 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
  }
`;

const pageHtml = `
  <section class="cl-page">
    <div class="cl-main">
      <header class="cv-hero">
        <div>
          <span class="cv-pill" style="background: #FF5793; color: #171717; transform: rotate(-1deg);">
            ${esc(cl.pill)}
          </span>
          <h1 class="cv-name">${esc(resume.name)}</h1>
          <div class="cv-subtitle">${esc(resume.headline)}</div>
        </div>
        <div class="cv-contact-box">
          <div>LOC: ${esc(resume.location)}</div>
          <div>MAIL: <a href="mailto:${esc(resume.email)}">${esc(resume.email)}</a></div>
          <div>IN: <a href="${esc(resume.linkedinUrl)}">${esc(resume.linkedinLabel)}</a></div>
        </div>
      </header>

      <div class="proj-window">
        <div class="proj-bar" style="background: #171717; color: #FFDE43;">
          <span>${esc(cl.briefBarLeft)}</span>
          <span style="background: #38D8C4; color: #171717; padding: 1px 7px; border: 1.5px solid #FFFDF9;">${esc(cl.briefBarRight)}</span>
        </div>
        <div class="brief-grid">
          <div class="brief-item">
            <span class="brief-key">TO</span>
            <span class="brief-val">${esc(cl.recipient)}</span>
          </div>
          <div class="brief-item">
            <span class="brief-key">POSITION</span>
            <span class="brief-val">${esc(cl.roleTitle)}</span>
          </div>
          <div class="brief-item">
            <span class="brief-key">CURRENT</span>
            <span class="brief-val">${esc(cl.currentRole)}</span>
          </div>
          <div class="brief-item">
            <span class="brief-key">HUBS</span>
            <span class="brief-val">${esc(cl.hubLocations)}</span>
          </div>
        </div>
      </div>

      <div>
        <div class="sec-head">
          <span class="sec-num" style="background: #38D8C4;">01</span>
          <h2 class="sec-title">Opening &amp; Motivation</h2>
        </div>
        <div class="profile-card">
          <div class="salutation">${esc(cl.salutation)}</div>
          <p>${esc(cl.opening)}</p>
        </div>
      </div>

      <div>
        <div class="sec-head">
          <span class="sec-num" style="background: #FF5793;">02</span>
          <h2 class="sec-title">Mandate Alignment &amp; Proven Foundations</h2>
        </div>
        <div class="skills-grid">
          ${cl.alignmentCards
            .map(
              (card) => `
            <div class="skill-card">
              <div class="skill-bar" style="${accentHeaderStyle(card.accent)}">${esc(card.code)}</div>
              <div class="skill-body">${esc(card.body)}</div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>

      <div>
        <div class="sec-head">
          <span class="sec-num" style="background: #FFDE43;">03</span>
          <h2 class="sec-title">Working With Digital Finance &amp; Closing</h2>
        </div>
        <div class="exp-card" style="border-left: 7px solid #FF5793;">
          ${cl.closingParagraphs.map((p) => `<p class="closing-p">${esc(p)}</p>`).join('')}
          <div class="sig-row">
            <div>
              <div class="sig-signoff">${esc(cl.signOff)}</div>
              <div class="sig-name">${esc(resume.name)}</div>
              <div class="sig-sub">${esc(cl.signatureSub)}</div>
            </div>
            <div class="sig-badges">
              ${cl.footerBadges
                .map(
                  (b) =>
                    `<span class="kpi-chip" style="background: ${chipBgHex(b.accent)};">${esc(b.label)}</span>`
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    </div>

    <footer class="page-foot">
      <span>${esc(cl.footerLeft)}</span>
      <span style="color: #FFDE43;">PAGE 01 / 01</span>
    </footer>
  </section>
`;

const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Arun Jose — Cover Letter (Siemens Energy AI &amp; Context Engineer FP&amp;A)</title>
  ${SHARED_GOOGLE_FONTS_LINK}
  <style>${css}</style>
</head>
<body>
  ${pageHtml}
</body>
</html>`;

const outDir = path.resolve('applications/siemens-energy-ai-context-engineer-fpa');
fs.mkdirSync(outDir, { recursive: true });

const workspaceHtmlPath = path.join(outDir, 'cover-letter.html');
const workspacePdfPath = path.join(outDir, 'Arun_Jose_Cover_Letter_Siemens_Energy_FPA.pdf');
const workspacePngPath = path.join(outDir, 'cover-letter-page-1.png');

const chromeProfileDir = path.join(os.tmpdir(), 'memphis-cover-letter-chrome');
fs.mkdirSync(chromeProfileDir, { recursive: true });
fs.writeFileSync(workspaceHtmlPath, fullHtml);

execFileSync(CHROME_PATH, [
  '--headless=new',
  '--no-sandbox',
  '--disable-gpu',
  `--user-data-dir=${chromeProfileDir}`,
  '--no-pdf-header-footer',
  '--virtual-time-budget=3000',
  `--print-to-pdf=${workspacePdfPath}`,
  `file:///${workspaceHtmlPath.replace(/\\/g, '/')}`
]);

execFileSync(CHROME_PATH, [
  '--headless=new',
  '--no-sandbox',
  '--disable-gpu',
  `--user-data-dir=${chromeProfileDir}`,
  '--hide-scrollbars',
  '--virtual-time-budget=3000',
  '--window-size=794,1123',
  `--screenshot=${workspacePngPath}`,
  `file:///${workspaceHtmlPath.replace(/\\/g, '/')}`
]);

const artifactPdfPath = path.join(ARTIFACT_DIR, 'Arun_Jose_Cover_Letter_Siemens_Energy_FPA.pdf');
const artifactPngPath = path.join(ARTIFACT_DIR, 'cover-letter-page-1.png');
const scratchHtmlPath = path.join(SCRATCH_DIR, 'cover-letter-full.html');
if (fs.existsSync(ARTIFACT_DIR)) {
  fs.mkdirSync(SCRATCH_DIR, { recursive: true });
  fs.copyFileSync(workspacePdfPath, artifactPdfPath);
  fs.copyFileSync(workspacePngPath, artifactPngPath);
  fs.copyFileSync(workspaceHtmlPath, scratchHtmlPath);
}

const txtLines = [
  '================================================================================',
  `${resume.name.toUpperCase()} — COVER LETTER`,
  `${resume.headline}`,
  '================================================================================',
  `Location: ${resume.location}`,
  `Email:    ${resume.email}`,
  `LinkedIn: ${resume.linkedinUrl}`,
  '',
  '--------------------------------------------------------------------------------',
  `${cl.briefBarLeft} | ${cl.briefBarRight}`,
  '--------------------------------------------------------------------------------',
  `To:       ${cl.recipient}`,
  `Company:  ${cl.company}`,
  `Position: ${cl.roleTitle}`,
  `Current:  ${cl.currentRole}`,
  `Hubs:     ${cl.hubLocations}`,
  '',
  cl.salutation,
  '',
  cl.opening,
  '',
  ...cl.alignmentCards.flatMap((c) => [`[${c.code}]`, c.body, '']),
  ...cl.closingParagraphs.flatMap((p) => [p, '']),
  cl.signOff,
  resume.name,
  cl.signatureSub,
  `[${cl.footerBadges.map((b) => b.label).join(' | ')}]`,
  '================================================================================',
  ''
];

const txtPath = path.join(outDir, 'Arun_Jose_Cover_Letter_Siemens_Energy_FPA.txt');
fs.writeFileSync(txtPath, txtLines.join('\n'));

console.log(`Rendered 1-page A4 Color Cover Letter PDF -> ${workspacePdfPath} (artifact mirror: ${artifactPdfPath})`);
console.log(`Rendered HTML -> ${workspaceHtmlPath}`);
console.log(`Rendered preview PNG -> ${workspacePngPath} (artifact mirror: ${artifactPngPath})`);
console.log(`Updated plain-text cover letter -> ${txtPath}`);
