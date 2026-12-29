const test = require('node:test');
const assert = require('node:assert');
const app = require('../src/app');

test('home and health respond', async () => {
  const server = app.listen(0);
  const url = `http://localhost:${server.address().port}`;
  try {
    assert.strictEqual((await fetch(url)).status, 200);
    const health = await (await fetch(`${url}/health`)).json();
    assert.strictEqual(health.status, 'ok');
  } finally {
    server.close();
  }
});
