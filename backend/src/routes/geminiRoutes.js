// routes/aiRoutes.js
import express from 'express';
const router = express.Router();
import * as aiController from '../controllers/geminiController.js'; // Importa todo el controlador con .js

// Define las rutas y asocia las funciones del controlador
router.post('/gemini', aiController.askAI);

export default router; // Exporta el router por defecto
