const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'theme.css'), 'utf8');

test('preparation reminder precedes the whole interactive speed test', () => {
  assert.ok(html.indexOf('class="test-reminder"') < html.indexOf('class="speed-workspace"'));
  for (const term of ['YouTube', 'Spotify', 'Stay in one place', 'Lightweight']) assert.match(html, new RegExp(term));
  assert.match(css, /\.test-reminder ol \{ display: grid; grid-template-columns: repeat\(3,/);
});

test('short metric glossary and SDG callout link to guide and mission', () => {
  const glossary = html.match(/<section class="metric-primer"[\s\S]*?<\/section>/)?.[0];
  assert.ok(glossary);
  for (const term of ['Download', 'Upload', 'Ping', 'Jitter', 'Mbps', 'ms']) assert.match(glossary, new RegExp(term));
  assert.match(glossary, /href="guide.html"/);
  const sdg = html.match(/<section class="speed-sdg"[\s\S]*?<\/section>/)?.[0];
  assert.ok(sdg);
  for (const number of ['4', '9', '10']) assert.match(sdg, new RegExp('SDG ' + number));
  assert.match(sdg, /href="about.html#vision-heading"/);
  assert.match(css, /\.about-main \.about-objective-list \{ max-width: none; margin: 20px 0 0; display: grid;/);
});
