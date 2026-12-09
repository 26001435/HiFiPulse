const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
test('home and About provide keyboard-friendly clearly illustrative meshes', () => {
  for (const file of ['index.html', 'about.html']) {
    const html = read(file);
    assert.match(html, /src="mesh\.js" defer/);
    assert.match(html, /class="concept-mesh"/);
    assert.match(html, /conceptual observation|illustrative—not student locations/);
    assert.equal((html.match(/data-mesh-stage=/g) || []).length, 3);
    assert.match(html, /role="status" aria-live="polite"/);
  }
  const script = read('mesh.js');
  assert.match(script, /document\.createElementNS/);
  assert.match(script, /button\.addEventListener\('click'/);
  assert.match(script, /button\.setAttribute\('aria-pressed'/);
  assert.doesNotMatch(script, /fetch\(|requestAnimationFrame|geolocation/);
});
