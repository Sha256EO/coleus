import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';

// Carga las variables de entorno
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001; 

// --- MIDDLEWARE GLOBAL ---

// 1. CORS: Configuración para permitir la comunicación con el frontend
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173', // Usar variable de entorno o fallback
    methods: 'POST',
    credentials: true,
}));

// 2. Body Parser: Para que Express pueda leer JSON en el body de las peticiones
app.use(bodyParser.json());

// --- RUTAS PRINCIPALES ---

// Montar las rutas de autenticación bajo el prefijo /api/auth
app.use('/api/auth', authRoutes);

// --- INICIALIZACIÓN DEL SERVIDOR ---
app.listen(PORT, () => {
    console.log(`🚀 Mock API de Autenticación (MVC) corriendo en http://localhost:${PORT}`);
    console.log(`Frontend URL permitida: ${process.env.FRONTEND_URL || 'http://localhost:5173'}`);
});