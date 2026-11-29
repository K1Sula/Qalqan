// Browser regression test in an ephemeral GitHub Actions environment.
// Screenshots identify this as a test run, not a deployed protection service.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { createServer } from 'node:http';

const repo = 'https://github.com/K1Sula/Qalqan';
const demo = 'http://127.0.0.1:8765/src/';
const prototype = await readFile(new URL('../src/index.html', import.meta.url));
const server = createServer((request, response) => {
  if (new URL(request.url, demo).pathname !== '/src/' && new URL(request.url, demo).pathname !== '/src/index.html') { response.writeHead(404); response.end(); return; }
  response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); response.end(prototype);
});
await new Promise(resolve => server.listen(8765, '127.0.0.1', resolve));
const checks = [], screenshots = [], errors = [], warnings = [];
await mkdir('evidence', { recursive: true });
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 1100 }, acceptDownloads: true });
const page = await context.newPage();
page.on('pageerror', e => errors.push(String(e)));
function check(name, value) { assert.ok(value, name); checks.push(name); }
async function captureApi(name, path, raw = false) {
  const apiPage = await context.newPage();
  // Official API access is used for CI-friendly metadata, not a fabricated GitHub UI.
  await apiPage.setExtraHTTPHeaders({ Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    Accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json' });
  const url = 'https://api.github.com' + path;
  const response = await apiPage.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  assert.ok(response?.ok(), `Read actual GitHub API evidence: ${path}`);
  await apiPage.evaluate(() => { document.body.style.fontSize = '17px'; document.body.style.zoom = '1.1'; });
  const file = `evidence/${name}.png`;
  await apiPage.screenshot({ path: file });
  screenshots.push({ file, url, representation: raw ? 'Actual raw-file API response' : 'Actual GitHub REST API response, not the GitHub commits UI', captured_at: new Date().toISOString() });
  await apiPage.close();
}
async function capture(name, url, locator, fallbackPath = null, raw = false) {
  try {
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(1800);
    assert.ok(response?.ok() && !/Access denied|Too many requests|Just a moment/i.test(await page.title()), `Unavailable HTML evidence page: ${url}`);
    const file = `evidence/${name}.png`;
    if (locator) await page.locator(locator).screenshot({ path: file });
    else await page.screenshot({ path: file });
    screenshots.push({ file, url, title: await page.title(), captured_at: new Date().toISOString() });
  } catch (e) {
    if (!fallbackPath) throw e;
    warnings.push(`HTML view unavailable for ${name}; used the official GitHub API response instead.`);
    await captureApi(name, fallbackPath, raw);
  }
}

try {
  await page.goto(demo, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.locator('#pFill').waitFor();
  check('Current neutral Qalqan prototype renders', !(await page.locator('body').innerText()).includes('60+'));
  check('Prototype has no discipline label', !/Ethical Digital Design|Open Source/.test(await page.locator('body').innerText()));
  check('Consent defaults are off', await page.locator('#cAuto:checked,#cSms:checked,#cAi:checked').count() === 0);
  await page.click('#pFill'); await page.waitForFunction(() => !document.querySelector('#s2').hidden);
  for (const lang of ['kk', 'ru', 'en']) {
    await page.click(`#langSeg button[data-lang="${lang}"]`);
    check(`Language ${lang}`, await page.locator('#phone').getAttribute('lang') === lang);
  }
  await page.click('#fsSeg button[data-fs="2"]');
  check('Enlarged text state', await page.locator('#phone').getAttribute('data-fs') === '2');
  await page.click('#tReal'); await page.click('[data-run="bank"]');
  await page.waitForFunction(() => !document.querySelector('#s4').hidden);
  check('Unknown-call plus bank scenario starts simulated pause', await page.locator('#s4').isVisible());
  await page.locator('#pChecklist input').first().check();
  check('Phrase verdict updates', await page.locator('#pVerdict').evaluate(e => e.classList.contains('scam')));
  await page.fill('#pCode', 'wrong'); await page.locator('#pExit').evaluate(e => e.requestSubmit());
  await page.waitForFunction(() => document.querySelector('#pExitMsg').textContent.length > 0);
  check('Wrong code leaves the pause active', await page.locator('#s4').isVisible());
  await page.fill('#pCode', 'Barsik'); await page.locator('#pExit').evaluate(e => e.requestSubmit());
  await page.waitForFunction(() => !document.querySelector('#s2').hidden);
  check('Correct demo code exits pause', await page.locator('#s2').isVisible());
  await page.click('[data-go="s5"]'); await page.click('#rThread .linkbtn');
  check('Simulated trusted-person status opens', await page.locator('#rStatusView').isVisible());
  await page.click('[data-run="known"]'); await page.waitForTimeout(5400);
  check('Known-contact scenario does not start pause', await page.locator('#s3').isVisible());
  await page.click('[data-go="s6"]');
  const [jsonDownload] = await Promise.all([page.waitForEvent('download'), page.click('#exJson')]);
  await jsonDownload.saveAs('evidence/demo-export.json');
  check('JSON export downloads', jsonDownload.suggestedFilename().endsWith('.json'));
  const [csvDownload] = await Promise.all([page.waitForEvent('download'), page.click('#exCsv')]);
  await csvDownload.saveAs('evidence/demo-export.csv');
  check('CSV export downloads', csvDownload.suggestedFilename().endsWith('.csv'));
  await page.click('[data-run="bank"]'); await page.waitForTimeout(600); await page.click('#pReset');
  await page.waitForTimeout(5400);
  check('Reset cancels pending scenario', await page.locator('#s1').isVisible());
  check('Reset clears local settings and outcomes', await page.evaluate(() => localStorage.getItem('qalqan.settings.v1') === null && localStorage.getItem('qalqan.events.v1') === null));
  check('No prototype JavaScript page errors', errors.length === 0);

  // Deterministic demo states are genuine rendered prototype screens, not real incidents.
  for (const [name, state] of [['onboarding', 'ob1'], ['home', 'home'], ['pause', 'p2'], ['trusted-person', 'r2'], ['privacy', 'v1']]) {
    await capture(`prototype-${name}`, `${demo}?shot=${state}&lang=ru&fs=1`, '#phone');
  }
  await page.goto(demo); await page.click('#pFill'); await page.waitForFunction(() => !document.querySelector('#s2').hidden);
  await page.screenshot({ path: 'evidence/prototype-layout.png' });
  screenshots.push({ file: 'evidence/prototype-layout.png', url: demo, captured_at: new Date().toISOString() });

  // These captures show the actual public GitHub UI, without signing in or changing it.
  await capture('github-repository', repo, null, '/repos/K1Sula/Qalqan');
  await capture('github-commits', `${repo}/commits/main/`, null, '/repos/K1Sula/Qalqan/commits?per_page=3');
  await captureApi('github-sultan-commits', '/repos/K1Sula/Qalqan/commits?author=K1Sula&per_page=1');
  await captureApi('github-dostyk-commits', '/repos/K1Sula/Qalqan/commits?author=bissembayevd&per_page=1');
  await captureApi('github-zharas-commits', '/repos/K1Sula/Qalqan/commits?author=yozhorachill&per_page=1');
  await captureApi('github-aizhan-commits', '/repos/K1Sula/Qalqan/commits?author=tuleeva&per_page=1');
  await captureApi('github-nazerke-commits', '/repos/K1Sula/Qalqan/commits?author=dnbinaz&per_page=1');
  await capture('github-migration-pr', `${repo}/pull/1`, null, '/repos/K1Sula/Qalqan/pulls/1');
  const response = await fetch('https://api.github.com/repos/K1Sula/Qalqan/actions/runs?per_page=30', {
    headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
  });
  assert.ok(response.ok, 'Read workflow evidence metadata');
  const data = await response.json();
  const ci = data.workflow_runs.find(r => r.name === 'CI' && r.conclusion === 'success');
  assert.ok(ci, 'Successful CI run exists');
  await capture('github-ci-tool', ci.html_url, null, `/repos/K1Sula/Qalqan/actions/runs/${ci.id}`);
  await capture('github-dependabot-config', `${repo}/blob/main/.github/dependabot.yml`, null, '/repos/K1Sula/Qalqan/contents/.github/dependabot.yml', true);
  await capture('github-mit-license', `${repo}/blob/main/LICENSE`, null, '/repos/K1Sula/Qalqan/contents/LICENSE', true);
} catch (e) {
  errors.push(String(e)); process.exitCode = 1;
} finally {
  const result = { captured_at: new Date().toISOString(), tested_commit: process.env.GITHUB_SHA, environment: "Ephemeral GitHub Actions HTTP test server on runner loopback; not a public deployment",
    browser: await browser.version(), checks, screenshots, errors, warnings,
    limits: 'Browser prototype tests and public UI captures; no real call/SMS, AI model, participant study, full WCAG or legal-compliance audit.' };
  await writeFile('evidence/results.json', JSON.stringify(result, null, 2));
  console.log(JSON.stringify({ checks: checks.length, screenshots: screenshots.length, errors, warnings }, null, 2));
  await browser.close(); await new Promise(resolve => server.close(resolve));
}
