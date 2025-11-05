import express from "express";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import cors from "cors";

import openaiRoutes from "./routes/openaiRoutes.js";
import authRoutes from "./routes/auth.routes.js";
import geminiRoutes from './routes/geminiRoutes.js';



const app = express();

app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}));
app.use(morgan("dev"));
app.use(express.json());
app.use(cookieParser());

//Uso de las rutas de backend
app.use("/api", authRoutes);
app.use("/api", openaiRoutes);
app.use("/api", geminiRoutes);


export default app;

