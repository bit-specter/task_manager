const express = require('express');
const taskRoutes = require('./routes/taskRoutes');
const requestLogger = require('./middlewares/requestLogger');
const notFoundHandler = require('./middlewares/notFoundHandler');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(express.json());
app.use(requestLogger);

app.use(taskRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
