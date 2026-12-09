const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
test('inspired dial is explicitly an illustration driven by real download values', () => {
  const html = read('index.html');
  const app = read('app.js');
  assert.match(html, /id="dial-fill"/);
  assert.match(html, /id="dial-needle"/);
  assert.match(html, /Illustrative 0–100 Mbps scale/);
  assert.match(html, /id="dial-value">—/);
  assert.match(app, /if \(metric === "download"\)/);
  assert.match(app, /measured \? Math\.min\(value, 100\) \/ 100 : 0/);
  assert.match(app, /needle\.hidden = !measured/);
  assert.match(app, /\$\("dial-value"\)\.textContent = \$\(id\)\.textContent/);
  assert.equal((html.match(/class="metric-primer"[\s\S]*?<\/section>/)?.[0].match(/aria-hidden="true"/g) || []).length, 4);
});
