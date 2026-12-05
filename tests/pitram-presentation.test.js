const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');

test('PITRAM deck has exactly the requested five sections and names', () => {
  const deck = read('pitram/presentation.html');
  assert.deepEqual([...deck.matchAll(/<section class="slide" id="([^"]+)"/g)].map(x => x[1]),
    ['title', 'team', 'problem', 'solution', 'impact']);
  for (const name of ['Adriel', 'Shafiq', 'Izzat', 'Abu Bakr', 'Ameer']) {
    assert.match(deck, new RegExp('<li>' + name + '</li>'));
  }
  assert.match(deck, /not been documented as built or validated/);
  assert.match(deck, /No claim of a working plate/);
});

test('scoring rubric totals 100 and keeps hardware claims conditional', () => {
  const notes = read('pitram/PRESENTATION_TEMPLATE.md');
  for (const weight of ['10%', '20%', '30%']) assert.ok(notes.includes(weight));
  assert.match(notes, /\*\*Total\*\* \| \*\*100%\*\*/);
  assert.match(notes, /browser test does not measure it/);
  assert.match(read('pitram/README.md'), /portrait attachment was not added/);
});
