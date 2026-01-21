const express = require('express');
const metrics = require('./metrics');

const app = express();
const port = 3000;

// Middleware to track metrics
app.use((req, res, next) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = (Date.now() - start) / 1000;
    metrics.httpRequestDuration.observe(
      { method: req.method, route: req.path, status_code: res.statusCode },
      duration
    );
    metrics.httpRequestCount.inc({
      method: req.method,
      route: req.path,
      status_code: res.statusCode,
    });
  });
  
  next();
});

// Metrics endpoint for Prometheus
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', metrics.register.contentType);
  res.end(await metrics.register.metrics());
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'healthy' });
});

// Sample API endpoint
app.get('/api/test', (req, res) => {
  metrics.functionCallCounter.inc({ function_name: 'api_test' });
  const add = require('./index');
  const result = add(2, 3);
  res.json({ result });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
  console.log(`Metrics available at http://localhost:${port}/metrics`);
});
