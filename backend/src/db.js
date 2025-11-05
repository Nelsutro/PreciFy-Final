import mongoose from "mongoose";
import { MONGODB_URI } from "./config.js";

//módulo de conexión con base de datos
export const conectarDB = async () => {
    try {
        if (!MONGODB_URI) {
            throw new Error("MONGODB_URI no está configurado");
        }

        await mongoose.connect(MONGODB_URI);
        console.log("Conexión exitosa");
    } catch (error) {
        console.error("Error al conectar con la base de datos:", error);
    }
};

