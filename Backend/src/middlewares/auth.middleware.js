import jwt from "jsonwebtoken";

export const checkAuth = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({ message: "Token requerido" });
        }

        if (!authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: "Formato de token no válido (Esperado: Bearer <token>)" });
        }

        const token = authHeader.split(" ")[1];
        
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;
        
        next();

    } catch (error) {
        res.status(401).json({ message: "Token inválido o expirado" });
    }
};

export const checkRole = (rolesPermitidos) => {
    return (req, res, next) => {
        if (!req.user || !req.user.role) {
            return res.status(401).json({ message: "No se encontró información de rol en el token." });
        }

        if (!rolesPermitidos.includes(req.user.role)) {
            return res.status(403).json({ message: "Acceso denegado. Rol insuficiente." });
        }
        
        next();
    };
};