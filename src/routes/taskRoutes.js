const express = require('express');
const taskController = require('../controllers/taskController');
const asyncHandler = require('../middlewares/asyncHandler');

const router = express.Router();

router.get('/tasks', asyncHandler(taskController.getAllTasks));
router.get('/tasks/:id', asyncHandler(taskController.getTaskById));
router.post('/tasks', asyncHandler(taskController.createTask));
router.put('/tasks/:id', asyncHandler(taskController.updateTask));
router.delete('/tasks/:id', asyncHandler(taskController.deleteTask));

module.exports = router;
