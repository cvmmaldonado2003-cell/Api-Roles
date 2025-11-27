import { body, validationResult } from "express-validator";

// Validar tarea
export const validateTaskBody = [
  body("title").notEmpty().withMessage("El título es obligatorio"),
  body("description").optional().isString(),
  body("status").optional().isIn(["pending", "in_progress", "done"]),

  (req, res, next) => {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      next();
    } catch (error) {
      res.status(500).json({ message: "Error validando datos" });
    }
  }
];

// Validar login / register
export const validateAuthBody = [
  body("email").isEmail().withMessage("Email inválido"),
  body("password").isLength({ min: 6 }).withMessage("Mínimo 6 caracteres"),

  (req, res, next) => {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      next();
    } catch (error) {
      res.status(500).json({ message: "Error validando usuario" });
    }
  }
];

