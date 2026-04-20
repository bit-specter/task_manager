const os = require('os');
const chalk = require('chalk');
const { checkConnection } = require('../config/db');

async function printBanner(port, apiRoutes, options = {}) {
  const nets = os.networkInterfaces();
  let networkAddress = '';

  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) {
        networkAddress = net.address;
      }
    }
  }

  const dbStatus = await checkConnection();
  const dbLabel = dbStatus.connected
    ? `${chalk.green('● Connected')} ${chalk.magenta(`— ${dbStatus.provider} (${dbStatus.dbName})`)}`
    : `${chalk.red('● Disconnected')} ${chalk.red(`— ${dbStatus.error}`)}`;

  const tableStatusLabel = options.tableStatus
    ? chalk.cyan(options.tableStatus)
    : chalk.gray('UNKNOWN');

  const divider = chalk.gray('--------------------------------------------------');

  console.log(`\n${divider}`);
  console.log(chalk.bold.cyan('TUGAS UTS: PEMROGRAMAN WEB 2'));
  console.log(chalk.white('Rest API CRUD with Express JS & PostgreSQL'));
  console.log(divider);

  console.log(`${chalk.white('  Status      :')} ${chalk.green('● Online')}`);
  console.log(`${chalk.white('  Database    :')} ${dbLabel}`);
  console.log(`${chalk.white('  Table tasks :')} ${tableStatusLabel}`);

  console.log(divider);

  console.log(`${chalk.white('  Name        :')} ${chalk.bold.white('Rifky Abdul Hanan')}`);
  console.log(`${chalk.white('  NIM         :')} ${chalk.bold.white('21552011052')}`);
  console.log(`${chalk.white('  Study Case  :')} ${chalk.bold.white('Task Manager API')}`);

  console.log(divider);

  console.log(chalk.bold.white('  AVAILABLE ENDPOINTS:'));

  const methodColors = {
    GET: chalk.yellow,
    POST: chalk.green,
    PUT: chalk.blue,
    DELETE: chalk.red,
    PATCH: chalk.magenta
  };

  for (const { prefix, router } of apiRoutes) {
    for (const layer of router.stack) {
      if (!layer.route) {
        continue;
      }

      for (const method of Object.keys(layer.route.methods)) {
        const upperMethod = method.toUpperCase();
        const color = methodColors[upperMethod] || chalk.white;
        console.log(`  ${color(upperMethod.padEnd(6))}  ${chalk.white(`${prefix}${layer.route.path}`)}`);
      }
    }
  }

  console.log(divider);

  console.log(chalk.bold.white('  READY TO RECEIVE REQUESTS:'));
  console.log(`  ${chalk.green('➜')}  ${chalk.bold('Local:  ')} ${chalk.cyan(`http://localhost:${port}/`)}`);

  if (networkAddress) {
    console.log(`  ${chalk.green('➜')}  ${chalk.bold('Network:')} ${chalk.cyan(`http://${networkAddress}:${port}/`)}`);
  }

  console.log(divider);
  console.log(chalk.italic.gray(' Press CTRL+C to shutdown the server\n'));
}

module.exports = {
  printBanner
};
