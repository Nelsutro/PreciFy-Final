import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    // --- Campos de Autenticación y Registro ---
    nombre: {
        type: String,
        required: true,
        trim: true,
    },
    correo: {
        type: String,
        required: true,
        trim: true,
        unique: true,
    },
    usuario: {
        type: String,
        required: true,
        trim: true,
        unique: true,
    },
    contrasenia: {
        type: String,
        required: true,
    },
    fechaRegistro: {
        type: Date,
        default: Date.now,
    },
    fechaCambioContrasenia: {
        type: Date,
        default: Date.now,
    },

    // --- Nuevos Campos del Perfil ---
    especializacion: {
        type: String,
        trim: true,
        default: '',
    },
    experiencia: {
        type: String,
        trim: true,
        default: '',
    },
    tecnologias: {
        type: [String], // Array de Strings
        default: [],
    },
    frameworks: {
        type: [String], // Array de Strings
        default: [],
    }
});

export default mongoose.model("usuarios", userSchema);