const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

test('shared header stays sticky with responsive anchor offset and readable mission headings', () => {
  const css = read('theme.css');
  assert.match(css, /\.site-header \{ position: sticky; top: 0; z-index: 2000;/);
  assert.match(css, /html \{ scroll-padding-top: calc\(var\(--site-header-height/);
  assert.match(css, /\.about-competition > \.guide-section-head \{ display: block;/);
  assert.match(css, /\.about-creators > \.guide-section-head \{ display: block;/);
  assert.match(css, /\.about-statement h2, \.about-statement > p:not\(\.eyebrow\)/);
});

test('dark palette has deeper backgrounds and brighter type across site and showcase', () => {
  const css = read('theme.css');
  const showcase = read('wavelens-showcase.html');
  assert.match(css, /--paper: #0d1210; --surface: #19221e; --ink: #f5f9f4/);
  assert.match(css, /--muted: #c6d5c9; --line: #53665a; --green: #b1ebc4/);
  assert.match(showcase, /data-theme="dark".*--bg:#0d1210;--panel:#19221e;--line:#53665a;--tx:#f5f9f4/);
});

test('shared script adds keyboard-usable back-to-top control with reduced motion', () => {
  const script = read('theme.js');
  assert.match(script, /new ResizeObserver\(updateHeaderHeight\)/);
  assert.match(script, /backToTop\.type = 'button'/);
  assert.match(script, /backToTop\.hidden = window\.scrollY < 300/);
  assert.match(script, /prefers-reduced-motion: reduce/);
  assert.match(read('theme.css'), /\.back-to-top\[hidden\] \{ display: none; \}/);
});
