const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
test('WaveLens concept displays and downloads the standalone SVG schematic', () => {
  const page = read('wavelens.html');
  const svg = read('assets/wavelens-schematic.svg');
  assert.match(page, /<img src="assets\/wavelens-schematic\.svg"[^>]*alt=/);
  assert.match(page, /href="assets\/wavelens-schematic\.svg" download=/);
  assert.match(svg, /<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
  assert.match(svg, /9\.8 \/ 14\.4 \/ 18\.3 \/ 21\.9 cm/);
  assert.match(svg, /not a cut-ready template or measured Wi-Fi result/);
});
