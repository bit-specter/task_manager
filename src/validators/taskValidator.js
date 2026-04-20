const AppError = require('../errors/AppError');

function validateRequiredTitle(title) {
  if (typeof title !== 'string' || title.trim().length === 0) {
    throw new AppError("Field 'title' tidak boleh kosong", 400);
  }
}

function validateOptionalTitle(title) {
  if (title !== undefined && (typeof title !== 'string' || title.trim().length === 0)) {
    throw new AppError("Field 'title' tidak boleh kosong", 400);
  }
}

module.exports = {
  validateRequiredTitle,
  validateOptionalTitle
};
