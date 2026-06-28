import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'ClaveAlternativaPorSiAcaso';

export const AuthService = {
    login: async (email, password) => {
        // Credenciales de prueba fijas para el proyecto del curso
        const ADMIN_EMAIL = "admin@techlab.com";
        const ADMIN_PASSWORD = "admin1234";

        // Validamos la identidad
        if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
            const error = new Error("Credenciales inválidas. Email o contraseña incorrectos.");
            error.status = 401;
            throw error;
        }

        // Si son válidas, generamos el Bearer Token (expira en 2 horas)
        const token = jwt.sign(
            { email: ADMIN_EMAIL, role: 'admin' },
            JWT_SECRET,
            { expiresIn: '2h' }
        );

        return token;
    }
};