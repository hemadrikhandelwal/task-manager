import express from "express";
import { createTask, getAllTask, getTaskById, deleteTask } from "../controllers/task.controller.js";
import { validateStringBody } from "../middleware/validation.middleware.js";

const router = express.Router()

router.post('/tasks', validateStringBody, createTask)
router.get('/tasks', getAllTask)
router.get('/tasks/:id', getTaskById)
// router.patch('/tasks/:id', updateTaskById)
router.delete('/tasks/:id', deleteTask)
export default router 