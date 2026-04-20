const app = require('./app');
const env = require('./config/env');
const { initializeDatabase } = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');
const { printBanner } = require('./utils/printBanner');
const logger = require('./utils/logger');

async function startServer() {
  try {
    const dbStatus = await initializeDatabase();

    app.listen(env.port, async () => {
      await printBanner(env.port, [{ prefix: '', router: taskRoutes }], {
        tableStatus: dbStatus.tableStatus
      });
    });
  } catch (error) {
    logger.error('Failed to start server', { message: error.message });
    process.exit(1);
  }
}

startServer();
