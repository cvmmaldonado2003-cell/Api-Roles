import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { findByEmail, createUser } from "../models/user.model.js";

const SECRET = process.env.JWT_SECRET;

// REGISTRO
export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Validación básica
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Faltan datos obligatorios" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "La contraseña debe tener mínimo 6 caracteres" });
    }

    const userExists = await findByEmail(email);

    if (userExists) {
      return res.status(400).json({ message: "El usuario ya existe" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await createUser({
      name,
      email,
      password: hashedPassword,
      role: role || "user" 
    });

    res.status(201).json({
      message: "Usuario creado correctamente",
      user: {
        id: newUser.id,
        name: newUser.name,
        role: newUser.role
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al registrar usuario" });
  }
};



// LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Complete todos los campos" });
    }

    const user = await findByEmail(email);

    if (!user) {
      return res.status(401).json({ message: "Correo o contraseña incorrectos" });
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(401).json({ message: "Correo o contraseña incorrectos" });
    }

    if (!SECRET) {
      return res.status(500).json({ message: "Error interno del servidor (JWT_SECRET no definido)" });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      SECRET,
      { expiresIn: "8h" }
    );

    res.json({
      message: "Inicio de sesión exitoso",
      token,
      user: {
        id: user.id,
        name: user.name,
        role: user.role
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error en login" });
  }
};
