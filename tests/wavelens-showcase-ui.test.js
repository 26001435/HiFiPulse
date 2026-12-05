const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = p => fs.readFileSync(path.join(__dirname, '..', p), 'utf8');
test('showcase retains its interactive SVG and animations with shared theme and quick test', () => {
  const page = read('wavelens-showcase.html');
  assert.match(page, /<svg id="bp"/);
  assert.match(page, /function draw\(\)/);
  assert.match(page, /requestAnimationFrame\(draw\)/);
  assert.match(page, /document\.querySelectorAll\('\.zone'\)/);
  for (const script of ['theme.js', 'config.js', 'engine.js', 'quick-options.js']) {
    assert.match(page, new RegExp('src="' + script.replace('.', '\\.') + '"'));
  }
  assert.match(page, /class="theme-toggle"/);
  assert.match(page, /data-theme="dark"/);
});
test('secondary-page quick options offer a sibling WaveLens tab', () => {
  const quick = read('quick-options.js');
  assert.match(quick, /waveLink\.href = 'wavelens-showcase\.html'/);
  assert.match(quick, /document\.body\.appendChild\(waveLink\)/);
  assert.match(read('theme.css'), /\.wavelens-trigger/);
});
