import { AuthService } from '../services/auth.service.js';

export const AuthController = {
    login: async (req, res) => {
        try {
            const { email, password } = req.body;

            
            if (!email || !password) {
                return res.status(400).json({
                    status: 400,
                    message: "El email y la contraseña son obligatorios."
                });
            }

            
            const token = await AuthService.login(email, password);

            
            res.status(200).json({
                message: "Autenticación exitosa.",
                token: `Bearer ${token}`
            });
            
        } catch (error) {
            res.status(error.status || 500).json({
                status: error.status || 500,
                message: error.message || "Error interno durante el inicio de sesión."
            });
        }
    }
};