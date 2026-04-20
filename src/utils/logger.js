const COLORS = {
  reset: '\x1b[0m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  magenta: '\x1b[35m',
  blue: '\x1b[34m'
};

function paint(color, text) {
  return `${COLORS[color] || ''}${text}${COLORS.reset}`;
}

function formatMeta(meta) {
  if (!meta) {
    return '';
  }

  try {
    return ` ${JSON.stringify(meta)}`;
  } catch (error) {
    return ' [meta_unserializable]';
  }
}

function log(level, message, meta) {
  const timestamp = new Date().toISOString();
  const base = `[${timestamp}] [${level.toUpperCase()}] ${message}${formatMeta(meta)}`;

  if (level === 'error') {
    console.log(paint('red', base));
    return;
  }

  if (level === 'warn') {
    console.log(paint('yellow', base));
    return;
  }

  console.log(base);
}

function logRequest(req) {
  const timestamp = new Date().toISOString();
  const line = `➜ INCOMING ${req.method} ${req.originalUrl} @ ${timestamp}`;
  console.log(paint('cyan', line));
}

function logResponse(req, statusCode, message) {
  const isSuccess = statusCode >= 200 && statusCode < 400;
  const result = isSuccess ? 'SUCCESS' : 'ERROR';
  const color = isSuccess ? 'green' : 'red';
  const line = `➜ ${result} ${req.method} ${req.originalUrl} | status=${statusCode} | message=${message || '-'} `;
  console.log(paint(color, line));
}

function startupReport({ port, dbConnected, tableStatus, endpoints, nim, name }) {
  const now = new Date().toISOString();
  const baseUrl = `http://localhost:${port}`;
  const dbText = dbConnected ? 'CONNECTED' : 'DISCONNECTED';

  console.log(paint('magenta', '============================================================'));
  console.log(paint('magenta', '➜ TASK MANAGER BACKEND STARTUP'));
  console.log(paint('blue', `➜ Time: ${now}`));
  console.log(paint('yellow', `➜ NIM: ${nim} | Name: ${name}`));
  console.log(paint(dbConnected ? 'green' : 'red', `➜ Database Status: ${dbText}`));
  console.log(paint('cyan', `➜ Table Status: ${tableStatus}`));
  console.log(paint('blue', `➜ Base URL: ${baseUrl}`));
  console.log(paint('magenta', '➜ Available Endpoints:'));

  endpoints.forEach((endpoint) => {
    console.log(paint('green', `  ➜ ${endpoint.method} ${endpoint.path}`));
  });

  console.log(paint('magenta', '============================================================'));
}

module.exports = {
  log,
  info: (message, meta) => log('info', message, meta),
  warn: (message, meta) => log('warn', message, meta),
  error: (message, meta) => log('error', message, meta),
  request: logRequest,
  response: logResponse,
  startupReport
};
