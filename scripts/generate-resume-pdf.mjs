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
const resume = JSON.parse(fs.readFileSync(resumePath, 'utf8'));

const SCRATCH_DIR = path.join(ARTIFACT_DIR, 'scratch');
fs.mkdirSync(SCRATCH_DIR, { recursive: true });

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

function periodChipStyle(accent) {
  return accentHeaderStyle(accent);
}

function accentColorHex(accent) {
  switch (accent) {
    case 'yellow':
      return '#FFDE43';
    case 'teal':
      return '#38D8C4';
    case 'pink':
      return '#FF5793';
    case 'ink':
    default:
      return '#171717';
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
    background: #FFF7E8;
    color: #171717;
    font-family: 'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .cv-page {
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
    page-break-after: always;
    break-after: page;
    border: none;
  }
  .cv-page:last-child {
    page-break-after: auto;
    break-after: auto;
  }
  .cv-hero {
    background: #FFDE43;
    border: 3px solid #171717;
    box-shadow: 5px 5px 0px #171717;
    padding: 14px 18px;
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
    font-size: 29px;
    line-height: 1.02;
    text-transform: uppercase;
    color: #171717;
    text-shadow: 2px 2px 0px #FFFDF9, 4px 4px 0px #FF5793;
    margin-top: 5px;
  }
  .cv-subtitle {
    font-family: 'Space Mono', Consolas, monospace;
    font-size: 10.6px;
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
    font-size: 13.2px;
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
    font-size: 10.5px;
    font-weight: 500;
    line-height: 1.46;
    color: #171717;
  }
  .skills-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .skill-card {
    background: #FFFDF9;
    border: 2px solid #171717;
    box-shadow: 3px 3px 0px #171717;
    overflow: hidden;
  }
  .skill-bar {
    font-family: 'Space Mono', Consolas, monospace;
    font-size: 9.4px;
    font-weight: 700;
    text-transform: uppercase;
    padding: 4px 9px;
    border-bottom: 2px solid #171717;
  }
  .skill-body {
    padding: 6.5px 9px;
    font-size: 9.8px;
    font-weight: 600;
    line-height: 1.38;
    color: #171717;
  }
  .exp-stack {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .exp-card {
    background: #FFFDF9;
    border: 2.5px solid #171717;
    box-shadow: 4px 4px 0px #171717;
    padding: 9px 12px;
  }
  .exp-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    border-bottom: 1.5px solid rgba(23, 23, 23, 0.16);
    padding-bottom: 4px;
    margin-bottom: 5px;
  }
  .exp-role {
    font-family: 'Archivo Black', 'Arial Black', sans-serif;
    font-size: 11.4px;
    text-transform: uppercase;
    color: #171717;
    line-height: 1.15;
  }
  .exp-org {
    font-family: 'Space Mono', Consolas, monospace;
    font-size: 10px;
    font-weight: 700;
    color: #171717;
    text-decoration: none;
  }
  .exp-meta {
    font-family: 'Space Mono', Consolas, monospace;
    font-size: 9.2px;
    font-weight: 700;
    padding: 2.5px 7px;
    border: 2px solid #171717;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .cv-ul {
    padding-left: 15px;
    list-style: square;
    display: flex;
    flex-direction: column;
    gap: 3.5px;
    font-size: 10.1px;
    line-height: 1.4;
    color: #171717;
    font-weight: 500;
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
    padding: 4.5px 10px;
    border-bottom: 2.5px solid #171717;
    font-family: 'Space Mono', Consolas, monospace;
    font-size: 9px;
    font-weight: 700;
    text-transform: uppercase;
  }
  .proj-body {
    padding: 8px 11px;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .proj-mini .proj-bar {
    padding: 3.5px 7px;
    font-size: 7.1px;
    gap: 4px;
    white-space: nowrap;
  }
  .proj-mini .proj-bar span:last-child {
    padding: 1px 4px !important;
  }
  .proj-mini .proj-body {
    padding: 7px 9px;
    gap: 4px;
  }
  .proj-mini .proj-title {
    font-size: 10.2px;
    line-height: 1.22;
  }
  .proj-mini .cv-ul {
    font-size: 9.5px;
    line-height: 1.35;
  }
  .proj-row-2col {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 8px;
  }
  .proj-title-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    flex-wrap: wrap;
  }
  .proj-title {
    font-family: 'Archivo Black', 'Arial Black', sans-serif;
    font-size: 11.4px;
    text-transform: uppercase;
    color: #171717;
  }
  .kpi-chip {
    font-family: 'Space Mono', Consolas, monospace;
    font-size: 9px;
    font-weight: 700;
    padding: 2px 7px;
    border: 2px solid #171717;
    box-shadow: 2px 2px 0px #171717;
    color: #171717;
  }
  .bottom-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    align-items: stretch;
  }
  .edu-card {
    background: #FFFDF9;
    border: 2px solid #171717;
    box-shadow: 3px 3px 0px #171717;
    padding: 8px 10px;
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
  .cv-page-1 .cv-hero {
    padding: 10px 14px;
    gap: 10px;
  }
  .cv-page-1 .cv-name {
    font-size: 26px;
  }
  .cv-page-1 .cv-subtitle {
    font-size: 8.8px;
    padding: 3px 7px;
    white-space: nowrap;
  }
  .cv-page-1 .profile-card {
    padding: 8px 12px;
    font-size: 9.9px;
    line-height: 1.35;
  }
  .cv-page-1 .skills-grid {
    gap: 6px;
  }
  .cv-page-1 .skill-body {
    padding: 5.5px 8.5px;
    font-size: 9.5px;
    line-height: 1.33;
  }
  .cv-page-1 .exp-stack {
    gap: 7px;
  }
  .cv-page-1 .exp-card {
    padding: 7px 11px;
  }
  .cv-page-1 .cv-ul {
    font-size: 9.7px;
    line-height: 1.33;
    gap: 2.5px;
  }
  .cv-page-2 .sec-head {
    margin-bottom: 5px;
  }
  .cv-page-2 .exp-stack {
    gap: 5.5px;
  }
  .cv-page-2 .exp-card {
    padding: 6px 10px;
  }
  .cv-page-2 .cv-ul {
    font-size: 9.25px;
    line-height: 1.27;
    gap: 1.8px;
  }
  .cv-page-2 .proj-body {
    padding: 5.5px 9px;
    gap: 3px;
  }
  .cv-page-2 .proj-mini .proj-body {
    padding: 4.5px 8px;
    gap: 2.5px;
  }
  .cv-page-2 .proj-mini .cv-ul {
    font-size: 9px;
    line-height: 1.24;
    gap: 1.8px;
  }
  .cv-page-2 .edu-card {
    padding: 5.5px 9px;
  }
`;

function renderExperienceCard(exp) {
  return `
    <div class="exp-card" style="border-left: 7px solid ${accentColorHex(exp.accent)};">
      <div class="exp-top">
        <div>
          <div class="exp-role">${esc(exp.role)}</div>
          <div class="exp-org">${esc(exp.company)}</div>
        </div>
        <span class="exp-meta" style="${periodChipStyle(exp.accent)}">
          ${esc(exp.location)} | ${esc(exp.period)}
        </span>
      </div>
      <ul class="cv-ul">
        ${exp.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}
      </ul>
    </div>
  `;
}

function renderCompactPdfProj(proj) {
  return `
    <div class="proj-window proj-mini">
      <div class="proj-bar" style="${accentHeaderStyle(proj.accent)}">
        <span>${esc(proj.code)}</span>
        <span style="background: #FFFDF9; color: #171717; padding: 1px 5px; border: 1.5px solid #171717;">${esc(proj.meta)}</span>
      </div>
      <div class="proj-body">
        <div class="proj-title-row">
          <div class="proj-title">${esc(proj.title)}</div>
          ${proj.statusTag ? `<span style="font-family: 'Space Mono', monospace; font-size: 7.8px; font-weight: 700; background: #FFF7E8; border: 1.5px solid #171717; padding: 0.5px 5px;">${esc(proj.statusTag)}</span>` : ''}
        </div>
        <ul class="cv-ul">
          ${proj.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;
}

const page1Experience = resume.experience.slice(0, 3);
const page2Experience = resume.experience.slice(3);
const featuredProjects = resume.selectedProjects.filter((p) => p.featured);
const compactProjects = resume.selectedProjects.filter((p) => !p.featured);
const row2Projects = compactProjects.slice(0, 2);
const row3Projects = compactProjects.slice(2);

const page1Html = `
  <section class="cv-page cv-page-1">
    <div style="display: flex; flex-direction: column; gap: 10px;">
      <header class="cv-hero">
        <div>
          <span class="cv-pill" style="background: #FF5793; color: #171717; transform: rotate(-1deg);">
            CURRICULUM VITAE // SYSTEMS &amp; AI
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

      <div>
        <div class="sec-head">
          <span class="sec-num" style="background: #38D8C4;">01</span>
          <h2 class="sec-title">Professional Profile</h2>
        </div>
        <div class="profile-card">${esc(resume.profileSummary)}</div>
      </div>

      <div>
        <div class="sec-head">
          <span class="sec-num" style="background: #FF5793;">02</span>
          <h2 class="sec-title">Core Technical Skills</h2>
        </div>
        <div class="skills-grid">
          ${resume.skillGroups
    .map(
      (grp) => `
            <div class="skill-card">
              <div class="skill-bar" style="${accentHeaderStyle(grp.accent)}">${esc(grp.title)}</div>
              <div class="skill-body">${esc(grp.skills.join(' • '))}</div>
            </div>
          `
    )
    .join('')}
        </div>
      </div>

      <div>
        <div class="sec-head">
          <span class="sec-num" style="background: #FFDE43;">03</span>
          <h2 class="sec-title">Professional Experience</h2>
        </div>
        <div class="exp-stack">
          ${page1Experience.map(renderExperienceCard).join('')}
        </div>
      </div>
    </div>

    <footer class="page-foot">
      <span>ARUN JOSE // SENIOR SOFTWARE, PLATFORM &amp; AI ENGINEER</span>
      <span style="color: #FFDE43;">PAGE 01 / 02</span>
    </footer>
  </section>
`;

const page2Html = `
  <section class="cv-page cv-page-2">
    <div style="display: flex; flex-direction: column; gap: 8px;">
      <div class="page-foot" style="background: #171717; color: #FFDE43; border: 2.5px solid #171717; box-shadow: 4px 4px 0px #171717;">
        <span>ARUN JOSE // CURRICULUM VITAE (CONTINUED)</span>
        <span>VEJLE, DENMARK · PAGE 02 / 02</span>
      </div>

      <div>
        <div class="sec-head">
          <span class="sec-num" style="background: #FFDE43;">03</span>
          <h2 class="sec-title">Professional Experience (Earlier Roles)</h2>
        </div>
        <div class="exp-stack">
          ${page2Experience.map(renderExperienceCard).join('')}
        </div>
      </div>

      <div>
        <div class="sec-head">
          <span class="sec-num" style="background: #171717; color: #FFDE43;">04</span>
          <h2 class="sec-title">Selected Projects</h2>
        </div>
        <div style="display: flex; flex-direction: column; gap: 8px;">
          ${featuredProjects
    .map(
      (proj) => `
            <div class="proj-window">
              <div class="proj-bar" style="${accentHeaderStyle(proj.accent)}">
                <span>${esc(proj.code)}</span>
                <span style="background: #FFFDF9; color: #171717; padding: 1px 6px; border: 1.5px solid #171717;">${esc(proj.meta)}</span>
              </div>
              <div class="proj-body">
                <div class="proj-title-row">
                  <div class="proj-title">${esc(proj.title)}</div>
                  ${proj.statusTag ? `<span style="font-family: 'Space Mono', monospace; font-size: 8.5px; font-weight: 700; background: #FFF7E8; border: 1.5px solid #171717; padding: 1px 6px;">${esc(proj.statusTag)}</span>` : ''}
                </div>
                ${proj.kpis.length > 0
          ? `<div style="display: flex; flex-wrap: wrap; gap: 5px;">
                        ${proj.kpis
            .map(
              (k, i) =>
                `<span class="kpi-chip" style="background: ${i === 0 ? '#38D8C4' : i === 1 ? '#FFDE43' : '#FFF7E8'};">${esc(k)}</span>`
            )
            .join('')}
                      </div>`
          : ''
        }
                <ul class="cv-ul">
                  ${proj.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}
                </ul>
              </div>
            </div>
          `
    )
    .join('')}
          <div class="proj-row-2col">
            ${row2Projects.map(renderCompactPdfProj).join('')}
          </div>
          <div class="proj-row-2col">
            ${row3Projects.map(renderCompactPdfProj).join('')}
          </div>
        </div>
      </div>

      <div class="bottom-grid">
        <div style="display: flex; flex-direction: column;">
          <div class="sec-head">
            <span class="sec-num" style="background: #38D8C4;">05</span>
            <h2 class="sec-title">Education</h2>
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px; flex: 1;">
            ${resume.education
    .map(
      (edu) => `
              <div class="edu-card" style="border-left: 6px solid ${accentColorHex(edu.accent)};">
                <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 6px;">
                  <div style="font-family: 'Archivo Black', sans-serif; font-size: 10.6px; text-transform: uppercase;">${esc(edu.degree)}</div>
                  <span style="font-family: 'Space Mono', monospace; font-size: 9px; font-weight: 700; background: #FFF7E8; border: 1.5px solid #171717; padding: 1px 5px;">${esc(edu.year)}</span>
                </div>
                <div style="font-family: 'Space Mono', monospace; font-size: 9.4px; font-weight: 700; margin-top: 2px;">${esc(edu.institution)}</div>
                ${edu.details ? `<div style="font-size: 9.4px; font-weight: 600; margin-top: 2px;">${esc(edu.details)}</div>` : ''}
              </div>
            `
    )
    .join('')}
          </div>
        </div>

        <div style="display: flex; flex-direction: column;">
          <div class="sec-head">
            <span class="sec-num" style="background: #FF5793;">06</span>
            <h2 class="sec-title">Recognition, Leadership &amp; Languages</h2>
          </div>
          <div class="edu-card" style="border-left: 6px solid #FF5793; display: flex; flex-direction: column; justify-content: space-between; gap: 9px; flex: 1;">
            <ul class="cv-ul">
              ${resume.recognitionAndAdditional.map((item) => `<li>${esc(item)}</li>`).join('')}
            </ul>
            <div style="border-top: 1.5px solid rgba(23,23,23,0.2); padding-top: 6px;">
              <div style="font-family: 'Space Mono', monospace; font-size: 9px; font-weight: 700; margin-bottom: 5px;">LANGUAGES</div>
              <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                ${resume.languages
    .map(
      (l) =>
        `<span style="font-family: 'Space Mono', monospace; font-size: 9px; font-weight: 700; padding: 2.5px 7px; border: 2px solid #171717; ${accentHeaderStyle(l.accent)}">${esc(l.name)}: ${esc(l.level)}</span>`
    )
    .join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <footer class="page-foot">
      <span>CONTACT: <a href="mailto:${esc(resume.email)}" style="color: #FFDE43; text-decoration: none;">${esc(resume.email)}</a> · ${esc(resume.linkedinLabel)}</span>
      <span style="color: #38D8C4;">PAGE 02 / 02</span>
    </footer>
  </section>
`;

function wrapHtml(bodyInner, extraPageCss = '') {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Arun Jose — Curriculum Vitae (Memphis Edition)</title>
  ${SHARED_GOOGLE_FONTS_LINK}
  <style>${css}\n${extraPageCss}</style>
</head>
<body>
  ${bodyInner}
</body>
</html>`;
}

const fullHtmlPath = path.join(SCRATCH_DIR, 'resume-full.html');
const page1HtmlPath = path.join(SCRATCH_DIR, 'resume-page-1.html');
const page2HtmlPath = path.join(SCRATCH_DIR, 'resume-page-2.html');
const chromeProfileDir = path.join(os.tmpdir(), 'memphis-resume-chrome');
fs.mkdirSync(chromeProfileDir, { recursive: true });

fs.writeFileSync(fullHtmlPath, wrapHtml(`${page1Html}\n${page2Html}`));
fs.writeFileSync(page1HtmlPath, wrapHtml(page1Html, 'html, body { height: 1123px; overflow: hidden; }'));
fs.writeFileSync(page2HtmlPath, wrapHtml(page2Html, 'html, body { height: 1123px; overflow: hidden; }'));

const publicPdfPath = path.resolve('public/Arun_Jose_Resume_Memphis.pdf');
const artifactPdfPath = path.join(ARTIFACT_DIR, 'Arun_Jose_Resume_Memphis.pdf');

execFileSync(CHROME_PATH, [
  '--headless=new',
  '--no-sandbox',
  '--disable-gpu',
  `--user-data-dir=${chromeProfileDir}`,
  '--no-pdf-header-footer',
  '--virtual-time-budget=6000',
  `--print-to-pdf=${publicPdfPath}`,
  `file:///${fullHtmlPath.replace(/\\/g, '/')}`
]);
fs.copyFileSync(publicPdfPath, artifactPdfPath);

for (const [pageIdx, htmlFile] of [[1, page1HtmlPath], [2, page2HtmlPath]]) {
  const pngOut = path.join(ARTIFACT_DIR, `resume-page-${pageIdx}.png`);
  execFileSync(CHROME_PATH, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    `--user-data-dir=${chromeProfileDir}`,
    '--hide-scrollbars',
    '--virtual-time-budget=6000',
    '--window-size=794,1123',
    `--screenshot=${pngOut}`,
    `file:///${htmlFile.replace(/\\/g, '/')}`
  ]);
}

// Keep public/Arun_Jose_CV_Placeholder.txt synchronized cleanly from src/data/resume.json
const txtLines = [
  '================================================================================',
  `${resume.name.toUpperCase()} — CURRICULUM VITAE`,
  `${resume.headline}`,
  '================================================================================',
  `Location: ${resume.location}`,
  `Email:    ${resume.email}`,
  `LinkedIn: ${resume.linkedinUrl}`,
  '',
  '--------------------------------------------------------------------------------',
  'PROFESSIONAL PROFILE',
  '--------------------------------------------------------------------------------',
  resume.profileSummary,
  '',
  '--------------------------------------------------------------------------------',
  'CORE TECHNICAL SKILLS',
  '--------------------------------------------------------------------------------',
  ...resume.skillGroups.map((g) => `- ${g.title}: ${g.skills.join(', ')}`),
  '',
  '--------------------------------------------------------------------------------',
  'PROFESSIONAL EXPERIENCE',
  '--------------------------------------------------------------------------------',
  ...resume.experience.flatMap((exp) => [
    `* ${exp.role} — ${exp.company} | ${exp.location} | ${exp.period}`,
    ...exp.bullets.map((b) => `  - ${b}`),
    ''
  ]),
  '--------------------------------------------------------------------------------',
  'SELECTED PROJECTS',
  '--------------------------------------------------------------------------------',
  ...resume.selectedProjects.flatMap((p) => [
    `* [${p.code}] ${p.title} (${p.meta})`,
    ...(p.statusTag ? [`  Status: ${p.statusTag}`] : []),
    ...(p.kpis.length > 0 ? [`  Key Metrics: ${p.kpis.join(' | ')}`] : []),
    ...p.bullets.map((b) => `  - ${b}`),
    ''
  ]),
  '--------------------------------------------------------------------------------',
  'EDUCATION',
  '--------------------------------------------------------------------------------',
  ...resume.education.flatMap((e) => [
    `* ${e.degree} — ${e.institution} | ${e.year}`,
    ...(e.details ? [`  ${e.details}`] : [])
  ]),
  '',
  '--------------------------------------------------------------------------------',
  'ADDITIONAL EXPERIENCE, RECOGNITION & LANGUAGES',
  '--------------------------------------------------------------------------------',
  ...resume.recognitionAndAdditional.map((r) => `- ${r}`),
  `- Languages: ${resume.languages.map((l) => `${l.name} (${l.level})`).join(', ')}`,
  '================================================================================',
  ''
];

const txtPath = path.resolve('public/Arun_Jose_CV_Placeholder.txt');
fs.writeFileSync(txtPath, txtLines.join('\n'));

console.log(`Rendered 2-page A4 Color PDF -> ${publicPdfPath} and ${artifactPdfPath}`);
console.log(`Updated plain-text CV -> ${txtPath}`);
