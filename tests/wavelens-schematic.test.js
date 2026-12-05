const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
test('WaveLens concept displays the supplied poster PNG and cautions against unsupported results', () => {
  const page = read('wavelens.html');
  const png = fs.readFileSync(path.join(root, 'assets/wavelens-poster-diagram.png'));
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(png.readUInt32BE(16), 2400);
  assert.equal(png.readUInt32BE(20), 1200);
  assert.match(page, /<img src="assets\/wavelens-poster-diagram\.png"[^>]*alt=/);
  assert.match(page, /href="assets\/wavelens-poster-diagram\.png" download/);
  assert.match(page, /\+3 to \+5 dB as measured, but this result is not documented here/);
  assert.doesNotMatch(page, /wavelens-schematic\.svg/);
});
