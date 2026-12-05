const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

test('About us has five unassigned creator slots and no broken portrait paths', () => {
  const section = read('about.html').match(/<section class="about-creators"[\s\S]*?<\/section>/)?.[0];
  assert.ok(section);
  for (const name of ['Adriel', 'Shafiq', 'Izzat', 'Abu Bakr', 'Ameer']) assert.match(section, new RegExp('<h3>' + name + '</h3>'));
  assert.equal((section.match(/class="creator"/g) || []).length, 5);
  assert.equal((section.match(/Portrait to come/g) || []).length, 5);
  assert.doesNotMatch(section, /<img/);
  assert.match(read('pitram/CREATORS_EDITING.md'), /permission to publish/);
});

test('pitch pages reflect grant-stage requirements without asserting measured hardware', () => {
  assert.match(read('about.html'), /physical prototype is not required at this grant stage/);
  assert.match(read('wavelens.html'), /funding would support design, materials and controlled testing/);
  assert.match(read('pitram/presentation.html'), /physical prototype is not required at submission/);
  const notes = read('pitram/PRESENTATION_TEMPLATE.md');
  for (const criterion of ['Problem description', 'Proposed solution', 'Positive impact', 'Implementation potential', 'Project presentation', 'Infographic poster']) assert.match(notes, new RegExp(criterion));
});
