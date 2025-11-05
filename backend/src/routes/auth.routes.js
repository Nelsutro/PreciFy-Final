import { Router } from "express";
import {
    login,
    logout,
    perfil,
    registro,
    verificarToken,
    actualizarPerfil,
} from "../controllers/auth.controller.js";
import { requerirAutenticacion } from "../middlewares/validateToken.js";
import { validarSchema } from "../middlewares/validator.middleware.js";
import { schemaLogin, schemaRegistro } from "../schemas/auth.schema.js";

const router = Router();

// --- Rutas existentes ---
router.post("/registro", validarSchema(schemaRegistro), registro);
router.post("/login", validarSchema(schemaLogin), login);
router.post("/logout", logout);
router.get("/perfil", requerirAutenticacion, perfil);
router.get("/verificacion", verificarToken);
router.put("/perfil", requerirAutenticacion, actualizarPerfil);


export default router;
