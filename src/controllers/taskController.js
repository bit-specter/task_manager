const taskService = require('../services/taskService');
const taskValidator = require('../validators/taskValidator');
const { sendSuccess } = require('../utils/apiResponse');

async function getAllTasks(req, res) {
  const tasks = await taskService.getAllTasks();
  return sendSuccess(res, {
    code: 200,
    message: 'Task list retrieved successfully',
    data: tasks
  });
}

async function getTaskById(req, res) {
  const task = await taskService.getTaskById(req.params.id);
  return sendSuccess(res, {
    code: 200,
    message: 'Task retrieved successfully',
    data: task
  });
}

async function createTask(req, res) {
  const { title, description } = req.body;
  taskValidator.validateRequiredTitle(title);

  const createdTask = await taskService.createTask({ title, description });
  return sendSuccess(res, {
    code: 201,
    message: 'Task created successfully',
    data: createdTask
  });
}

async function updateTask(req, res) {
  const { title, description, is_completed } = req.body;
  taskValidator.validateOptionalTitle(title);

  const updatedTask = await taskService.updateTask(req.params.id, {
    title,
    description,
    is_completed
  });

  return sendSuccess(res, {
    code: 200,
    message: 'Task updated successfully',
    data: updatedTask
  });
}

async function deleteTask(req, res) {
  await taskService.deleteTask(req.params.id);
  return sendSuccess(res, {
    code: 200,
    message: 'Task deleted successfully',
    data: null
  });
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};
