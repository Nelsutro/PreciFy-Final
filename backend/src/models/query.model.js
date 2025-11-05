import mongoose from "mongoose";

const querySchema = new mongoose.Schema({
    consulta: { type: String, required: true },
    respuesta: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Consultas", querySchema);
