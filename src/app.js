
const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const logger = require('./logger');

const {
  register,
  httpRequestsTotal,
  httpErrorsTotal,
  httpRequestDuration
} = require('./metrics');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// HTTP request logging with Morgan and Winston
app.use(
  morgan('combined', {
    stream: {
      write: (message) => logger.info(message.trim())
    }
  })
);

// Collect HTTP metrics (excluding Prometheus scrapes)
app.use((req, res, next) => {
  if (req.path === '/metrics') {
    return next();
  }

  const startTime = process.hrtime();

  res.on('finish', () => {
    const duration = process.hrtime(startTime);
    const durationInSeconds = duration[0] + duration[1] / 1e9;

    const route = req.route?.path || req.path;
    const labels = {
      method: req.method,
      route,
      status_code: String(res.statusCode)
    };

    httpRequestsTotal.inc(labels);
    httpRequestDuration.observe(labels, durationInSeconds);

    if (res.statusCode >= 400) {
      httpErrorsTotal.inc(labels);
    }
  });

  next();
});

// Home route
app.get('/', (req, res) => {
  logger.info('API homepage accessed');

  res.json({
    message: 'Atelier 7 - Logs et Monitoring API',
    status: 'running'
  });
});

// Health check
app.get('/health', (req, res) => {
  const databaseStatus =
    mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';

  res.json({
    status: 'UP',
    database: databaseStatus,
    timestamp: new Date().toISOString()
  });
});

// Simulated error route
app.get('/error', (req, res) => {
  const error = new Error('Simulated error for Atelier 7');

  logger.error('An error occurred in the API', {
    message: error.message,
    route: '/error'
  });

  res.status(500).json({
    status: 'ERROR',
    message: 'A simulated error occurred'
  });
});

// Prometheus metrics endpoint
app.get('/metrics', async (req, res) => {
  try {
    res.set('Content-Type', register.contentType);
    res.end(await register.metrics());
  } catch (error) {
    logger.error('Failed to generate Prometheus metrics', {
      message: error.message
    });

    res.status(500).end('Unable to generate metrics');
  }
});

// 404 handler
app.use((req, res) => {
  logger.warn('Route not found', {
    method: req.method,
    url: req.originalUrl
  });

  res.status(404).json({
    status: 'NOT_FOUND',
    message: 'Route not found'
  });
});

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/atelier7')
  .then(() => {
    logger.info('Connected to MongoDB');
  })
  .catch((error) => {
    logger.error('MongoDB connection failed', {
      message: error.message
    });
  });

// Start server
app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}`);
});
