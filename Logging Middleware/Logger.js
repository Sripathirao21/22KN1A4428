const fs = require('fs');
const path = require('path');

const logFilePath = path.join(__dirname, 'logs.txt');

const logger = (req, res, next) => {
  const log = `${new Date().toISOString()} - ${req.method} ${req.originalUrl} ${
    req.user ? 'by ' + req.user.username : ''
  }\n`;

  fs.appendFile(logFilePath, log, (err) => {
    if (err) console.error('Logging failed:', err);
  });

  next();
};

module.exports = logger;