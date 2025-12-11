const express = require('express');
const router = express.Router();
const taskController = require('../controller/taskController');
const isAuthenticated = require('../middlewares/isAuthenticated');


router.get('/tasks', isAuthenticated, taskController.getMyTasks);

router.post('/tasks', isAuthenticated, taskController.createTask);


router.patch('/tasks/:taskId', isAuthenticated, taskController.updateTask);


router.patch('/tasks/:taskId/completed', isAuthenticated, taskController.completedTask);


router.delete('/tasks/:taskId', isAuthenticated, taskController.deleteTask);

module.exports = router;
