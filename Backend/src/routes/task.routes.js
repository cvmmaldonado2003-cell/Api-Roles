import express from "express";
import { checkAuth, checkRole } from "../middlewares/auth.middleware.js";
import { validateTaskBody } from "../middlewares/validation.middleware.js";
import { getTasks, createTask, updateTask, deleteTask, getTask } from "../controllers/task.controller.js";


const router = express.Router();

router.get("/tasks", checkAuth, getTasks);
router.get("/tasks/:id", checkAuth, getTask);
router.post("/tasks", checkAuth, checkRole("admin"), validateTaskBody, createTask);
router.put("/tasks/:id", checkAuth, checkRole("admin"), validateTaskBody, updateTask);
router.delete("/tasks/:id", checkAuth, checkRole("admin"), deleteTask);

export default router;
