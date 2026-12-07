const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const root = path.join(__dirname, '..');

test('homepage exposes the presentation preview and all three download files', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(html, /id="proposal-presentation-heading">Proposal Presentation/);
  assert.match(html, /href="pitram\/presentation.html">Open the presentation/);
  for (const name of ['presentation.html', 'presentation.css', 'presentation.js']) {
    assert.match(html, new RegExp('href="pitram/' + name.replace('.', '\\.') + '" download="' + name.replace('.', '\\.') + '"'));
    assert.ok(fs.existsSync(path.join(root, 'pitram', name)));
  }
  assert.match(html, /href="pitram\/proposal-presentation\.zip" download=/);
  assert.doesNotMatch(fs.readFileSync(path.join(root, 'pitram/README.md'), 'utf8'), /POSTER_DRAFT/);
});

test('offline ZIP has the current HTML, CSS and JS at the same directory level', () => {
  const names = ['presentation.html', 'presentation.css', 'presentation.js'];
  const zip = path.join(root, 'pitram/proposal-presentation.zip');
  const output = execFileSync('python3', ['-c', 'import sys,zipfile; z=zipfile.ZipFile(sys.argv[1]); print("\\n".join(z.namelist())); print("MATCH" if all(z.read(n)==open(sys.argv[2]+"/"+n,"rb").read() for n in sys.argv[3:]) else "MISMATCH")', zip, path.join(root, 'pitram'), ...names], { encoding: 'utf8' });
  assert.deepEqual(output.trim().split('\n'), [...names, 'MATCH']);
});
