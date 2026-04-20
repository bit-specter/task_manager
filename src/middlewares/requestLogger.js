const logger = require('../utils/logger');

function requestLogger(req, res, next) {
  logger.request(req);

  const originalJson = res.json.bind(res);
  res.json = (payload) => {
    if (payload && payload.status && payload.status.message) {
      res.locals.responseMessage = payload.status.message;
    }
    return originalJson(payload);
  };

  res.on('finish', () => {
    logger.response(req, res.statusCode, res.locals.responseMessage || res.statusMessage);
  });

  next();
}

module.exports = requestLogger;
