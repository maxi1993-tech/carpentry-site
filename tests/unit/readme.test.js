// Premier test du site : il prouve seulement que la vérification GitHub lance bien les tests.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('le dépôt a sa présentation', () => {
  const readme = fs.readFileSync(path.join(__dirname, '..', '..', 'README.md'), 'utf8');
  assert.match(readme, /^# carpentry-site/);
});
