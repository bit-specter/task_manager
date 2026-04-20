const { version } = require('../../package.json');

const STATUS_NAMES = {
  200: 'OK',
  201: 'CREATED',
  400: 'BAD_REQUEST',
  401: 'UNAUTHORIZED',
  403: 'FORBIDDEN',
  404: 'NOT_FOUND',
  409: 'CONFLICT',
  422: 'UNPROCESSABLE_ENTITY',
  500: 'INTERNAL_SERVER_ERROR'
};

function getStatusName(code) {
  return STATUS_NAMES[code] || 'UNKNOWN_STATUS';
}

function getMeta() {
  return {
    version,
    server_time: new Date().toISOString()
  };
}

function sendSuccess(res, { code = 200, message = 'Success', data = null }) {
  const payload = {
    status: {
      code,
      name: getStatusName(code),
      message
    },
    meta: getMeta(),
    data
  };

  return res.status(code).json(payload);
}

function sendError(res, { code = 500, message = 'Internal server error' }) {
  const payload = {
    status: {
      code,
      name: getStatusName(code),
      message
    },
    meta: getMeta(),
    data: null
  };

  return res.status(code).json(payload);
}

module.exports = {
  sendSuccess,
  sendError,
  getStatusName
};