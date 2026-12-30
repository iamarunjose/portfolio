import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import {
  CHROME_PATH,
  ARTIFACT_DIR
} from './lib/memphis-pdf-kit.mjs';

function esc(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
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
    background: #FFFFFF;
    color: #1A1A1A;
    font-family: 'Times New Roman', Times, Georgia, serif;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .corp-page {
    width: 794px;
    height: 1123px;
    padding: 36px 52px 30px 52px;
    background: #FFFFFF;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
    page-break-after: always;
    break-after: page;
  }
  .corp-page:last-child {
    page-break-after: auto;
    break-after: auto;
  }
  .corp-main {
    display: flex;
    flex-direction: column;
  }
  .masthead {
    text-align: center;
    padding-bottom: 10px;
    border-bottom: 3px double #12263F;
    margin-bottom: 14px;
  }
  .name {
    font-size: 24px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #12263F;
    text-transform: uppercase;
    line-height: 1.1;
  }
  .subtitle {
    margin-top: 4px;
    font-size: 10.6px;
    font-weight: 400;
    font-style: italic;
    color: #1A1A1A;
    line-height: 1.25;
    white-space: nowrap;
  }
  .contact-row {
    margin-top: 4px;
    font-size: 9.8px;
    font-weight: 400;
    color: #4A5568;
    line-height: 1.25;
  }
  .contact-row a {
    color: #12263F;
    text-decoration: none;
  }
  .sep {
    margin: 0 7px;
    color: #4A5568;
  }
  .running-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    padding-bottom: 5px;
    margin-bottom: 16px;
    border-bottom: 1px solid #CBD5E1;
    font-size: 9.2px;
    color: #4A5568;
  }
  .running-name {
    font-weight: 700;
    color: #12263F;
    letter-spacing: 0.06em;
  }
  .running-right {
    font-style: italic;
  }
  .section {
    margin-bottom: 14px;
  }
  .section-p2 {
    margin-bottom: 18px;
  }
  .section-title {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    color: #12263F;
    padding-bottom: 3px;
    margin-bottom: 8px;
    border-bottom: 1px solid #12263F;
  }
  .summary-text {
    font-size: 10.4px;
    font-weight: 400;
    line-height: 1.4;
    color: #1A1A1A;
    text-align: justify;
  }
  .exp-entry {
    margin-bottom: 11px;
  }
  .exp-entry:last-child {
    margin-bottom: 0;
  }
  .entry-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 10px;
    margin-bottom: 3px;
  }
  .entry-title-line {
    font-size: 10.3px;
    line-height: 1.25;
    color: #1A1A1A;
  }
  .role-title {
    font-weight: 700;
    color: #12263F;
  }
  .org-dash {
    color: #4A5568;
    margin: 0 3px;
  }
  .org-name {
    font-weight: 400;
    font-style: italic;
    color: #1A1A1A;
  }
  .entry-meta {
    font-size: 9.6px;
    font-weight: 400;
    color: #4A5568;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
    flex-shrink: 0;
  }
  .corp-ul {
    list-style: disc;
    padding-left: 16px;
    margin: 0;
  }
  .corp-ul li {
    font-size: 10.2px;
    font-weight: 400;
    line-height: 1.37;
    color: #1A1A1A;
    text-align: justify;
    margin-bottom: 2.6px;
  }
  .corp-ul li:last-child {
    margin-bottom: 0;
  }
  .skill-row {
    font-size: 10.2px;
    line-height: 1.38;
    color: #1A1A1A;
    padding: 2.5px 0;
    border-bottom: none;
  }
  .skill-row:first-child {
    padding-top: 0;
  }
  .skill-row:last-child {
    padding-bottom: 0;
  }
  .skill-cat {
    font-weight: 700;
    color: #12263F;
    margin-right: 4px;
  }
  .proj-entry {
    margin-bottom: 12px;
    padding-bottom: 10px;
    border-bottom: 1px solid #CBD5E1;
  }
  .proj-entry:last-child {
    margin-bottom: 0;
    padding-bottom: 0;
    border-bottom: none;
  }
  .proj-eval {
    font-size: 9.5px;
    font-style: italic;
    color: #4A5568;
    margin-bottom: 4.5px;
    line-height: 1.35;
  }
  .proj-status {
    font-size: 9.3px;
    font-weight: 400;
    font-style: italic;
    color: #4A5568;
    margin-left: 4px;
  }
  .edu-entry {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
    padding: 4.5px 0;
    border-bottom: none;
  }
  .edu-entry:first-child {
    padding-top: 0;
  }
  .edu-entry:last-child {
    padding-bottom: 0;
  }
  .edu-degree {
    font-size: 10.4px;
    font-weight: 700;
    color: #12263F;
    line-height: 1.28;
  }
  .edu-inst {
    font-size: 9.9px;
    font-weight: 400;
    font-style: italic;
    color: #1A1A1A;
    margin-top: 1.5px;
  }
  .edu-details {
    font-size: 9.4px;
    color: #4A5568;
    margin-top: 1.5px;
  }
  .lang-row {
    margin-top: 8px;
    padding-top: 7px;
    border-top: 1px solid #CBD5E1;
    font-size: 10px;
    color: #1A1A1A;
  }
  .lang-label {
    font-weight: 700;
    color: #12263F;
    margin-right: 6px;
  }
  .corp-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 7px;
    border-top: 1px solid #CBD5E1;
    font-size: 9.2px;
    font-style: italic;
    color: #4A5568;
    flex-shrink: 0;
  }
  .corp-footer a {
    color: #4A5568;
    text-decoration: none;
  }
  .corp-page-1 .masthead {
    padding-bottom: 14px;
    margin-bottom: 21px;
  }
  .corp-page-1 .name {
    font-size: 26.5px;
  }
  .corp-page-1 .subtitle {
    font-size: 11px;
    margin-top: 5px;
  }
  .corp-page-1 .contact-row {
    font-size: 9.8px;
    margin-top: 6.5px;
    line-height: 1.52;
  }
  .corp-page-1 .section {
    margin-bottom: 24px;
  }
  .corp-page-1 .section-title {
    font-size: 11.2px;
    padding-bottom: 4.5px;
    margin-bottom: 11px;
  }
  .corp-page-1 .summary-text {
    font-size: 10.85px;
    line-height: 1.5;
  }
  .corp-page-1 .skill-row {
    font-size: 10.6px;
    line-height: 1.46;
    padding: 4.5px 0;
  }
  .corp-page-1 .exp-entry {
    margin-bottom: 19px;
  }
  .corp-page-1 .exp-entry:last-child {
    margin-bottom: 0;
  }
  .corp-page-1 .entry-header {
    margin-bottom: 4.5px;
  }
  .corp-page-1 .entry-title-line {
    font-size: 10.6px;
  }
  .corp-page-1 .entry-meta {
    font-size: 9.7px;
  }
  .corp-page-1 .corp-ul li {
    font-size: 10.6px;
    line-height: 1.48;
    margin-bottom: 4.5px;
  }
  .corp-page-1 .corp-ul li:last-child {
    margin-bottom: 0;
  }
  .corp-page-2 .running-header {
    margin-bottom: 24px;
  }
  .corp-page-2 .section-p2 {
    margin-bottom: 32px;
  }
  .corp-page-2 .section-title {
    font-size: 11.2px;
    padding-bottom: 4.5px;
    margin-bottom: 12px;
  }
  .corp-page-2 .proj-entry {
    margin-bottom: 20px;
    padding-bottom: 18px;
  }
  .corp-page-2 .proj-entry:last-child {
    margin-bottom: 0;
    padding-bottom: 0;
  }
  .corp-page-2 .entry-title-line {
    font-size: 10.7px;
  }
  .corp-page-2 .proj-eval {
    font-size: 9.4px;
    margin-bottom: 6px;
    white-space: nowrap;
  }
  .corp-page-2 .corp-ul li {
    font-size: 10.75px;
    line-height: 1.5;
    margin-bottom: 4.5px;
  }
  .corp-page-2 .edu-entry {
    padding: 10px 0;
  }
  .corp-page-2 .edu-degree {
    font-size: 10.85px;
  }
  .corp-page-2 .edu-inst {
    font-size: 10.35px;
  }
  .corp-page-2 .edu-details {
    font-size: 9.9px;
  }
  .corp-page-2 .lang-row {
    font-size: 10.45px;
    margin-top: 14px;
    padding-top: 12px;
  }
`;

function wrapHtml(bodyInner, title, extraCss = '') {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${esc(title)}</title>
  <style>${css}\n${extraCss}</style>
</head>
<body>
  ${bodyInner}
</body>
</html>`;
}

export function buildCorporateCvHtml(resume) {
  const page1Roles = resume.experience.slice(0, 4);
  const page2Roles = resume.experience.slice(4);
  const academicResearch = resume.selectedProjects.filter((p) => p.featured);
  const engineeringProjects = resume.selectedProjects.filter((p) => !p.featured);

  const page1Html = `
  <section class="corp-page corp-page-1">
    <div class="corp-main">
      <header class="masthead">
        <h1 class="name">${esc(resume.name)}</h1>
        <div class="subtitle">${esc(resume.headline)}</div>
        <div class="contact-row">
          <div>
            <span>${esc(resume.location)}</span>
            <span class="sep">|</span>
            <a href="mailto:${esc(resume.email)}">${esc(resume.email)}</a>
            <span class="sep">|</span>
            <a href="tel:${esc((resume.phone ?? '').replace(/\s+/g, ''))}">${esc(resume.phone ?? resume.phonePlaceholder)}</a>
          </div>
          <div>
            <a href="${esc(resume.linkedinUrl)}">${esc(resume.linkedinLabel)}</a>
            <span class="sep">|</span>
            ${resume.githubUrl ? `<a href="${esc(resume.githubUrl)}">${esc(resume.githubLabel ?? resume.githubUrl)}</a>` : `<span>${esc(resume.githubPlaceholder)}</span>`}
            <span class="sep">|</span>
            ${resume.portfolioUrl ? `<a href="${esc(resume.portfolioUrl)}">${esc(resume.portfolioLabel ?? resume.portfolioUrl)}</a>` : `<span>${esc(resume.portfolioPlaceholder)}</span>`}
          </div>
        </div>
      </header>

      <div class="section">
        <h2 class="section-title">Professional Summary</h2>
        <p class="summary-text">${esc(resume.profileSummary)}</p>
      </div>

      <div class="section">
        <h2 class="section-title">Technical Expertise</h2>
        ${resume.skillGroups
          .map(
            (grp) => `
          <div class="skill-row">
            <span class="skill-cat">${esc(grp.title)}:</span>${esc(grp.skills.join(', '))}
          </div>
        `
          )
          .join('')}
      </div>

      <div class="section" style="margin-bottom: 0;">
        <h2 class="section-title">Professional Experience</h2>
        ${page1Roles
          .map(
            (exp) => `
          <div class="exp-entry">
            <div class="entry-header">
              <div class="entry-title-line">
                <span class="role-title">${esc(exp.role)}</span>
                <span class="org-dash">—</span>
                <span class="org-name">${esc(exp.company)}</span>
              </div>
              <span class="entry-meta">${esc(exp.location)} | ${esc(exp.period)}</span>
            </div>
            <ul class="corp-ul">
              ${exp.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}
            </ul>
          </div>
        `
          )
          .join('')}
      </div>
    </div>

    <footer class="corp-footer">
      <span>${esc(resume.name)} — Curriculum Vitae</span>
      <span>Page 1 of 2</span>
    </footer>
  </section>
  `;

  const page2Html = `
  <section class="corp-page corp-page-2">
    <div class="corp-main">
      <div class="running-header">
        <span class="running-name">${esc(resume.name.toUpperCase())}</span>
        <span class="running-right">Curriculum Vitae | ${esc(resume.location)} | ${esc(resume.email)}</span>
      </div>

      <div class="section-p2">
        <h2 class="section-title">Professional Experience (Continued)</h2>
        ${page2Roles
          .map(
            (exp) => `
          <div class="exp-entry">
            <div class="entry-header">
              <div class="entry-title-line">
                <span class="role-title">${esc(exp.role)}</span>
                <span class="org-dash">—</span>
                <span class="org-name">${esc(exp.company)}</span>
              </div>
              <span class="entry-meta">${esc(exp.location)} | ${esc(exp.period)}</span>
            </div>
            <ul class="corp-ul">
              ${exp.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}
            </ul>
          </div>
        `
          )
          .join('')}
      </div>

      <div class="section-p2">
        <h2 class="section-title">Academic Research</h2>
        ${academicResearch
          .map(
            (proj) => `
          <div class="proj-entry">
            <div class="entry-header">
              <div class="entry-title-line">
                <span class="role-title">${esc(proj.title)}</span>
              </div>
              <span class="entry-meta">${esc(proj.meta)}</span>
            </div>
            ${
              proj.statusTag || proj.kpis.length > 0
                ? `<div class="proj-eval">${esc([proj.statusTag, ...proj.kpis].filter(Boolean).join(' · '))}</div>`
                : ''
            }
            <ul class="corp-ul">
              ${proj.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}
            </ul>
          </div>
        `
          )
          .join('')}
      </div>

      <div class="section-p2">
        <h2 class="section-title">Selected Engineering Projects</h2>
        ${engineeringProjects
          .map(
            (proj) => `
          <div class="proj-entry">
            <div class="entry-header">
              <div class="entry-title-line">
                <span class="role-title">${esc(proj.title)}</span>
                ${
                  proj.statusTag
                    ? `<span class="proj-status">— ${esc(proj.statusTag)}</span>`
                    : ''
                }
              </div>
              <span class="entry-meta">${esc(proj.meta)}</span>
            </div>
            <ul class="corp-ul">
              ${proj.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}
            </ul>
          </div>
        `
          )
          .join('')}
      </div>

      <div class="section-p2">
        <h2 class="section-title">Education</h2>
        ${resume.education
          .map(
            (edu) => `
          <div class="edu-entry">
            <div>
              <div class="edu-degree">${esc(edu.degree)}</div>
              <div class="edu-inst">${esc(edu.institution)}</div>
              ${edu.details ? `<div class="edu-details">${esc(edu.details)}</div>` : ''}
            </div>
            <span class="entry-meta">${esc(edu.year)}</span>
          </div>
        `
          )
          .join('')}
      </div>

      <div class="section-p2" style="margin-bottom: 0;">
        <h2 class="section-title">Additional Experience, Recognition &amp; Languages</h2>
        <ul class="corp-ul">
          ${resume.recognitionAndAdditional.map((item) => `<li>${esc(item)}</li>`).join('')}
        </ul>
        <div class="lang-row">
          <span class="lang-label">Languages:</span>${esc(resume.languages.map((l) => `${l.name} (${l.level})`).join(' · '))}
        </div>
      </div>
    </div>

    <footer class="corp-footer">
      <span>${esc(resume.name)} · <a href="mailto:${esc(resume.email)}">${esc(resume.email)}</a> · <a href="${esc(resume.linkedinUrl)}">${esc(resume.linkedinLabel)}</a></span>
      <span>Page 2 of 2</span>
    </footer>
  </section>
  `;

  const docTitle = `${resume.name} — Curriculum Vitae (Corporate Edition)`;
  return {
    fullHtml: wrapHtml(`${page1Html}\n${page2Html}`, docTitle),
    page1Html: wrapHtml(page1Html, `${docTitle} — Page 1`, 'html, body { height: 1123px; overflow: hidden; }'),
    page2Html: wrapHtml(page2Html, `${docTitle} — Page 2`, 'html, body { height: 1123px; overflow: hidden; }')
  };
}

function runCli() {
  const resumePath = path.resolve('src/data/resume-corporate.json');
  const resume = JSON.parse(fs.readFileSync(resumePath, 'utf8'));

  const SCRATCH_DIR = path.join(ARTIFACT_DIR, 'scratch');
  fs.mkdirSync(SCRATCH_DIR, { recursive: true });

  const { fullHtml, page1Html, page2Html } = buildCorporateCvHtml(resume);

  const fullHtmlPath = path.join(SCRATCH_DIR, 'resume-corporate-full.html');
  const page1HtmlPath = path.join(SCRATCH_DIR, 'resume-corporate-page-1.html');
  const page2HtmlPath = path.join(SCRATCH_DIR, 'resume-corporate-page-2.html');

  const chromeProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'corporate-cv-chrome-'));

  fs.writeFileSync(fullHtmlPath, fullHtml);
  fs.writeFileSync(page1HtmlPath, page1Html);
  fs.writeFileSync(page2HtmlPath, page2Html);

  const publicPdfPath = path.resolve('public/Arun_Jose_CV_Corporate.pdf');
  const artifactPdfPath = path.join(ARTIFACT_DIR, 'Arun_Jose_CV_Corporate.pdf');

  try {
    execFileSync(CHROME_PATH, [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      `--user-data-dir=${chromeProfileDir}`,
      '--no-pdf-header-footer',
      '--virtual-time-budget=3000',
      `--print-to-pdf=${publicPdfPath}`,
      `file:///${fullHtmlPath.replace(/\\/g, '/')}`
    ]);
    fs.copyFileSync(publicPdfPath, artifactPdfPath);

    for (const [pageIdx, htmlFile] of [[1, page1HtmlPath], [2, page2HtmlPath]]) {
      const pngOut = path.join(ARTIFACT_DIR, `resume-corporate-page-${pageIdx}.png`);
      execFileSync(CHROME_PATH, [
        '--headless=new',
        '--no-sandbox',
        '--disable-gpu',
        `--user-data-dir=${chromeProfileDir}`,
        '--hide-scrollbars',
        '--virtual-time-budget=3000',
        '--window-size=794,1123',
        `--screenshot=${pngOut}`,
        `file:///${htmlFile.replace(/\\/g, '/')}`
      ]);
    }
  } finally {
    fs.rmSync(chromeProfileDir, { recursive: true, force: true });
  }

  const txtLines = [
    `${resume.name.toUpperCase()}`,
    `${resume.headline}`,
    `${resume.location} | ${resume.email} | ${resume.phone ?? resume.phonePlaceholder}`,
    `${resume.linkedinUrl} | ${resume.githubUrl ?? resume.githubPlaceholder} | ${resume.portfolioUrl ?? resume.portfolioPlaceholder}`,
    '',
    'PROFESSIONAL SUMMARY',
    '--------------------------------------------------------------------------------',
    resume.profileSummary,
    '',
    'TECHNICAL EXPERTISE',
    '--------------------------------------------------------------------------------',
    ...resume.skillGroups.map((g) => `${g.title}: ${g.skills.join(', ')}`),
    '',
    'PROFESSIONAL EXPERIENCE',
    '--------------------------------------------------------------------------------',
    ...resume.experience.flatMap((exp) => [
      `${exp.role} — ${exp.company} | ${exp.location} | ${exp.period}`,
      ...exp.bullets.map((b) => `- ${b}`),
      ''
    ]),
    'ACADEMIC RESEARCH',
    '--------------------------------------------------------------------------------',
    ...resume.selectedProjects
      .filter((p) => p.featured)
      .flatMap((p) => [
        `${p.title} (${p.meta})`,
        ...(p.statusTag || p.kpis.length > 0
          ? [[p.statusTag, ...p.kpis].filter(Boolean).join(' | ')]
          : []),
        ...p.bullets.map((b) => `- ${b}`),
        ''
      ]),
    'SELECTED ENGINEERING PROJECTS',
    '--------------------------------------------------------------------------------',
    ...resume.selectedProjects
      .filter((p) => !p.featured)
      .flatMap((p) => [
        `${p.title} (${p.meta})${p.statusTag ? ` — ${p.statusTag}` : ''}`,
        ...p.bullets.map((b) => `- ${b}`),
        ''
      ]),
    'EDUCATION',
    '--------------------------------------------------------------------------------',
    ...resume.education.flatMap((e) => [
      `${e.degree} — ${e.institution} | ${e.year}`,
      ...(e.details ? [`  ${e.details}`] : [])
    ]),
    '',
    'ADDITIONAL EXPERIENCE, RECOGNITION & LANGUAGES',
    '--------------------------------------------------------------------------------',
    ...resume.recognitionAndAdditional.map((r) => `- ${r}`),
    `Languages: ${resume.languages.map((l) => `${l.name} (${l.level})`).join(' · ')}`,
    ''
  ];

  const txtPath = path.resolve('public/Arun_Jose_CV_Corporate.txt');
  fs.writeFileSync(txtPath, txtLines.join('\n'));

  console.log(`Rendered 2-page A4 Corporate PDF -> ${publicPdfPath} and ${artifactPdfPath}`);
  console.log(`Updated plain-text Corporate CV -> ${txtPath}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  runCli();
}
