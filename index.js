import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import productsRouter from './src/routes/products.routes.js';
import authRouter from './src/routes/auth.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors()); 
app.use(bodyParser.json()); 

// --- Enlace de Rutas ---
app.use('/api/products', productsRouter);
app.use('/auth', authRouter);

// Middleware para manejar rutas desconocidas (Error 404)
app.use((req, res, next) => {
    res.status(404).json({
        status: 404,
        message: `La ruta ${req.originalUrl} no fue encontrada en este servidor.`
    });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo exitosamente en el puerto: ${PORT}`);
});