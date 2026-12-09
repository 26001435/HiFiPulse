const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'wavelens-showcase.html'), 'utf8');

test('showcase offers accessible side/top/front/angled schematic views', () => {
  for (const view of ['side', 'top', 'front', 'angle']) assert.match(html, new RegExp('data-view="' + view + '"'));
  assert.match(html, /aria-label="Simulator viewing angle"/);
  assert.match(html, /other\.setAttribute\('aria-pressed',String\(other===button\)\)/);
  assert.match(html, /cv\.setAttribute\('aria-label',views\[view\]/);
  assert.match(html, /function otherView\(\)/);
  assert.match(html, /if\(view!=='side'\)/);
  assert.match(html, /requestAnimationFrame\(draw\)/);
});

test('blueprint equation and device drawing follow theme contrast', () => {
  assert.match(html, /\.insp \.f\{background:transparent;color:var\(--tx\)/);
  assert.match(html, /#bp\{background:var\(--bg\)/);
  assert.match(html, /canvas\{background:var\(--bg\)/);
  assert.match(html, /fill="url\(#ht\)" stroke="var\(--tx\)"/);
  assert.match(html, /attributeFilter:\['data-theme'\]/);
  const js = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  assert.ok(js);
  require('node:vm').compileFunction(js, []);
});
