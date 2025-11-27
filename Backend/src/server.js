import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import taskRoutes from "./routes/task.routes.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api", taskRoutes);

app.listen(3000, () => console.log("Servidor activo en puerto 3000"));
console.log('Conectando a:', process.env.DB_HOST);

