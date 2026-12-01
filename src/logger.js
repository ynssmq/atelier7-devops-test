
const winston = require('winston');
const fs = require('fs');
const path = require('path');

// Create logs directory if it does not exist
const logsDirectory = path.join(__dirname, '..', 'logs');

if (!fs.existsSync(logsDirectory)) {
  fs.mkdirSync(logsDirectory, { recursive: true });
}

const logger = winston.createLogger({
  level: 'info',

  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),

  transports: [
    new winston.transports.Console(),

    new winston.transports.File({
      filename: path.join(logsDirectory, 'app.log')
    })
  ]
});

module.exports = logger;
