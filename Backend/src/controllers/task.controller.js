import {
  getAllTasks as getAllTasksModel,
  getTaskById,
  createTask as createTaskModel,
  updateTask as updateTaskModel,
  deleteTask as deleteTaskModel
} from "../models/task.model.js";


// VER TODAS LAS TAREAS
export const getTasks = async (req, res) => {
  try {
    const tasks = await getAllTasksModel();
    res.json(tasks);
  } catch (error) {
    res.status(500).json({
      message: "Error obteniendo tareas",
      error: error.message
    });
  }
};


// VER TAREA POR ID
export const getTask = async (req, res) => {
  try {
    const id = req.params.id;

    const task = await getTaskById(id);

    if (!task) {
      return res.status(404).json({
        message: "Tarea no encontrada"
      });
    }

    res.json(task);

  } catch (error) {
    res.status(500).json({
      message: "Error buscando tarea",
      error: error.message
    });
  }
};


// CREAR TAREA (ADMIN)
export const createTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    if (!title) {
      return res.status(400).json({
        message: "El título es obligatorio"
      });
    }

    const newTask = await createTaskModel({
      title,
      description,
      status,
      created_by: req.user.id
    });

    res.status(201).json({
      message: "Tarea creada",
      task: newTask
    });

  } catch (error) {
    res.status(500).json({
      message: "Error creando tarea",
      error: error.message
    });
  }
};


// ACTUALIZAR TAREA
export const updateTask = async (req, res) => {
  try {
    const id = req.params.id;
    const { title, description, status } = req.body;

    const exists = await getTaskById(id);

    if (!exists) {
      return res.status(404).json({
        message: "No existe la tarea"
      });
    }

    const updated = await updateTaskModel(id, {
      title,
      description,
      status
    });

    res.json({
      message: "Tarea actualizada",
      task: updated
    });

  } catch (error) {
    res.status(500).json({
      message: "Error actualizando tarea",
      error: error.message
    });
  }
};


// ELIMINAR TAREA
export const deleteTask = async (req, res) => {
  try {
    const id = req.params.id;

    const deleted = await deleteTaskModel(id);

    if (!deleted) {
      return res.status(404).json({
        message: "No se pudo eliminar"
      });
    }

    res.json({
      message: "Tarea eliminada"
    });

  } catch (error) {
    res.status(500).json({
      message: "Error eliminando tarea",
      error: error.message
    });
  }
};
