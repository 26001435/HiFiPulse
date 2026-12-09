const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
test('dark artwork is available for header and browser-tab favicon', () => {
  const dark = fs.readFileSync(path.join(root, 'assets/hifipulse-mark-dark.png'));
  const light = fs.readFileSync(path.join(root, 'assets/hifipulse-mark.png'));
  const favicon = fs.readFileSync(path.join(root, 'favicon.png'));
  assert.deepEqual(favicon, dark);
  assert.notDeepEqual(light, dark);
  assert.equal(dark.readUInt32BE(16), 2000);
  assert.equal(dark.readUInt32BE(20), 2000);
  const theme = fs.readFileSync(path.join(root, 'theme.js'), 'utf8');
  assert.match(theme, /value === 'dark' \? 'assets\/hifipulse-mark-dark\.png' : 'assets\/hifipulse-mark\.png'/);
  assert.match(theme, /document\.querySelectorAll\('\.brand-logo'\)/);
});
