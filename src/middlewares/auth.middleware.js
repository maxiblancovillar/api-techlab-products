import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'ClaveAlternativaPorSiAcaso';

export const validateToken = (req, res, next) => {
    
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
        return res.status(401).json({
            status: 401,
            message: "Acceso denegado. No se proporcionó un token de autenticación."
        });
    }

    const parts = authHeader.split(' ');
    
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
        return res.status(401).json({
            status: 401,
            message: "Formato de token inválido. Debe utilizar el esquema 'Bearer <token>'."
        });
    }

    const token = parts[1];

    try {
        
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();

    } catch (error) {
        
        return res.status(403).json({
            status: 403,
            message: "Token inválido o expirado. No tiene permisos para realizar esta operación."
        });
    }
};