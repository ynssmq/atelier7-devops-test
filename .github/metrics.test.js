
const { test } = require('node:test');
const assert = require('node:assert/strict');

const {
  register,
  httpRequestsTotal,
  httpErrorsTotal
} = require('../src/metrics');

test('HTTP request counter records requests', async () => {
  httpRequestsTotal.inc({
    method: 'GET',
    route: '/test',
    status_code: '200'
  });

  const metrics = await register.metrics();

  assert.match(metrics, /http_requests_total/);
  assert.match(metrics, /route="\/test"/);
});

test('HTTP error counter records errors', async () => {
  httpErrorsTotal.inc({
    method: 'GET',
    route: '/error',
    status_code: '500'
  });

  const metrics = await register.metrics();

  assert.match(metrics, /http_errors_total/);
  assert.match(metrics, /route="\/error"/);
});
