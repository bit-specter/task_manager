const AppError = require('../errors/AppError');

function notFoundHandler(req, res, next) {
  next(new AppError('Endpoint tidak ditemukan', 404));
}

module.exports = notFoundHandler;
