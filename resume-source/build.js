// Regenerates resume.pdf from resume-source/resume.html.
// Run from the repo root: node resume-source/build.js
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.join(__dirname, 'resume.html'));
  await page.pdf({
    path: path.join(__dirname, '..', 'resume.pdf'),
    format: 'Letter',
    preferCSSPageSize: true,
    printBackground: true,
  });
  await browser.close();
  console.log('Wrote resume.pdf');
})();
