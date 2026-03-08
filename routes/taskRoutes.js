import express from 'express'
import { getTask } from '../controllers/taskController.js';
import { createTask } from '../controllers/taskController.js';
import { updateTask } from '../controllers/taskController.js';
import { deleteTask } from '../controllers/taskController.js';

const taskRouter = express.Router();

taskRouter.get('/', getTask)
taskRouter.post('/', createTask)
taskRouter.put('/:id', updateTask)
taskRouter.delete('/:id', deleteTask)
export default taskRouter;