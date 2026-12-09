const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

test('all main website pages load shared contact and socials section', () => {
  for (const page of ['index.html', 'about.html', 'guide.html', 'map.html', 'rankings.html', 'planner.html', 'wavelens.html', 'wavelens-showcase.html']) {
    assert.match(read(page), /<script src="socials\.js" defer><\/script>/, page);
  }
  const js = read('socials.js');
  assert.match(js, /https:\/\/forms\.gle\/Ao6K81wJy7AWZ5ac8/);
  assert.match(js, /Our Socials/);
  assert.match(js, /Brought to you by PASUM students, Team HiFi/);
  for (const platform of ['YouTube', 'Instagram', 'Threads']) {
    assert.match(js, new RegExp('aria-label="' + platform + ' profile coming soon"'));
  }
  assert.equal((js.match(/type="button" disabled/g) || []).length, 3);
  assert.equal((js.match(/<svg viewBox=/g) || []).length, 3);
  assert.match(js, /rel="noopener noreferrer"/);
  const deck = read('pitram/presentation.html');
  assert.match(deck, /Our Socials/);
  assert.match(deck, /https:\/\/forms\.gle\/Ao6K81wJy7AWZ5ac8/);
  assert.match(deck, /Brought to you by PASUM students, Team HiFi/);
  assert.match(read('pitram/presentation.css'), /@media print \{ \.deck-socials \{ display: none;/);
});
