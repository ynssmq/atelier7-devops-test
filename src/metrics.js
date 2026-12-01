
const client = require('prom-client');

// Registry for all application metrics
const register = new client.Registry();

register.setDefaultLabels({
  app: 'atelier-7-api'
});

// Collect Node.js default metrics (RAM, CPU, event loop...)
client.collectDefaultMetrics({
  register,
  prefix: 'nodejs_'
});

// Total HTTP requests
const httpRequestsTotal = new client.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status_code'],
  registers: [register]
});

// Total HTTP errors
const httpErrorsTotal = new client.Counter({
  name: 'http_errors_total',
  help: 'Total number of HTTP errors',
  labelNames: ['method', 'route', 'status_code'],
  registers: [register]
});

// HTTP response duration
const httpRequestDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code'],
  registers: [register],
  buckets: [0.1, 0.5, 1, 2, 5]
});

module.exports = {
  register,
  httpRequestsTotal,
  httpErrorsTotal,
  httpRequestDuration
};
