const logger = require('../utils/logger');
const { sendError } = require('../utils/apiResponse');

function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';

  logger.error('Request failed', {
    method: req.method,
    url: req.originalUrl,
    statusCode,
    message
  });

  return sendError(res, {
    code: statusCode,
    message
  });
}

module.exports = errorHandler;
