const prometheus = require('prom-client');

// Create metrics
const httpRequestDuration = new prometheus.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.1, 0.5, 1, 2, 5],
});

const httpRequestCount = new prometheus.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status_code'],
});

const functionCallCounter = new prometheus.Counter({
  name: 'function_calls_total',
  help: 'Total number of function calls',
  labelNames: ['function_name'],
});

const functionDuration = new prometheus.Histogram({
  name: 'function_duration_seconds',
  help: 'Duration of function execution in seconds',
  labelNames: ['function_name'],
  buckets: [0.001, 0.01, 0.1, 0.5, 1],
});

module.exports = {
  httpRequestDuration,
  httpRequestCount,
  functionCallCounter,
  functionDuration,
  register: prometheus.register,
};
