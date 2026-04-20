const AppError = require('../errors/AppError');
const taskRepository = require('../repositories/taskRepository');

function parseTaskId(idParam) {
  const id = Number(idParam);

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError('ID tidak valid', 400);
  }

  return id;
}

async function getAllTasks() {
  return taskRepository.findAll();
}

async function getTaskById(idParam) {
  const id = parseTaskId(idParam);
  const task = await taskRepository.findById(id);

  if (!task) {
    throw new AppError('Task tidak ditemukan', 404);
  }

  return task;
}

async function createTask(payload) {
  return taskRepository.createTask({
    title: payload.title.trim(),
    description: payload.description
  });
}

async function updateTask(idParam, payload) {
  const id = parseTaskId(idParam);

  const normalizedPayload = {
    ...payload,
    title: payload.title !== undefined ? payload.title.trim() : undefined
  };

  const updatedTask = await taskRepository.updateTask(id, normalizedPayload);

  if (!updatedTask) {
    throw new AppError('Task tidak ditemukan', 404);
  }

  return updatedTask;
}

async function deleteTask(idParam) {
  const id = parseTaskId(idParam);
  const deletedTask = await taskRepository.deleteTask(id);

  if (!deletedTask) {
    throw new AppError('Task tidak ditemukan', 404);
  }
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};
