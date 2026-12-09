const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
test('new square logo is shared by header and favicon', () => {
  const logo = fs.readFileSync(path.join(root, 'assets/hifipulse-mark.png'));
  const favicon = fs.readFileSync(path.join(root, 'favicon.png'));
  assert.equal(logo.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(logo.readUInt32BE(16), 2000);
  assert.equal(logo.readUInt32BE(20), 2000);
  assert.equal(favicon.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.notEqual(logo.equals(favicon), true, 'the browser tab uses the dark artwork');
  for (const page of ['index', 'about', 'guide', 'map', 'planner', 'rankings', 'wavelens']) {
    const html = fs.readFileSync(path.join(root, page + '.html'), 'utf8');
    assert.match(html, /aria-label="HiFiPulse home"/);
    assert.match(html, /src="assets\/hifipulse-mark.png" width="52" height="52"/);
  }
});
