// Loads the build as a consumer does, by the package's name, so its exports map serves it: require() as CommonJS
// does, then import(), in one process, so the two can be compared export by export. The e2e suite runs src through
// Vitest, whose module runner links named imports Node refuses, so only this sees the build as Node loads it.
const assert = require('node:assert/strict');

const { name } = require('../package.json');
const required = require(name);

void import(name).then((imported) => {
  const names = Object.keys(imported);

  assert.ok(names.length > 0, `${name} exports nothing`);
  assert.deepEqual(Object.keys(required), names);
  for (const key of names) {
    assert.equal(required[key], imported[key], `require() and import() give two ${key}`);
  }

  console.info(`Node ${process.versions.node}: require() and import() of ${name} give the same ${names.length} exports`);
});
