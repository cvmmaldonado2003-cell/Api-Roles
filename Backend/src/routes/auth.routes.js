import express from "express";
import { login, register } from "../controllers/auth.controller.js";
import { validateAuthBody } from "../middlewares/validation.middleware.js";

const router = express.Router();

router.post("/login", validateAuthBody, login);
router.post("/register", validateAuthBody, register);

export default router;
