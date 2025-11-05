import dotenv from "dotenv";
dotenv.config();

// controllers/aiController.js
import { GoogleGenerativeAI } from "@google/generative-ai";
import Query from "../models/query.model.js"; // Importa con .js

// Carga la API Key desde las variables de entorno
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Función para manejar la consulta a la IA y guardarla
export const askAI = async (req, res) => {
    const { prompt, usuario } = req.body;

    if (!prompt) {
        return res.status(400).json({ error: "El prompt es requerido." });
    }

    const { especializacion, experiencia, tecnologias, frameworks } = usuario;

    const consulta = `
        Datos e información del profesional:
        - Especialización: ${especializacion || "no especificada"}
        - Experiencia: ${experiencia || "no especificada"}
        - Tecnologías: ${(tecnologias || []).join(", ") || "no especificadas"}
        - Frameworks: ${(frameworks || []).join(", ") || "no especificados"}

        Prompt del usuario:
        ${prompt}

        Basado en lo anterior, genera una sugerencia precisa y útil.
        **Instrucciones de formato:**
        - Formatea la respuesta usando Markdown.
        - Utiliza títulos de nivel 2 (##) para las secciones principales.
        - Utiliza negritas (**) para resaltar los puntos clave o conceptos importantes.
        - Utiliza listas con viñetas (*) para enumerar elementos o pasos.
        - Asegúrate de que el texto sea claro, legible y bien estructurado.

        Si los campos de información del profesional están vacíos, solicita amablemente rellenar la información en el apartado de perfil de la página.
        Si el prompt del usuario es muy breve o no tiene relación con ámbitos laborales o productivos en el área tecnológica, solicita generar el prompt nuevamente.
        En caso de que ambos se cumplan, realiza las dos solicitudes.

        Si el prompt está relacionado con ámbitos laborales o productivos del area tecnológica, pero es muy básico y no ofrece más detalles, intenta darle un resultado estimado según el contexto del mercado y sus habilidades.
        Entrega las tarifas en clp.
    `;

    try {
        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash-preview-05-20",
        });
        // const chat = model.startChat({
        //     history: [],
        //     generationConfig: {
        //         maxOutputTokens: 1000,
        //     },
        // });

        // const result = await chat.sendMessage(prompt);

        const result = await model.generateContent(consulta);
        const response = await result.response.text();
        console.log("Respuesta de la IA:", response);
        // Guarda la consulta y la respuesta en la base de datos
        const newQuery = new Query({
            consulta: consulta,
            respuesta: response,
        });
        await newQuery.save();

        res.status(200).json({
            consulta: consulta,
            respuesta: response,
            message: "Consulta procesada y guardada exitosamente.",
        });
    } catch (error) {
        console.error("Error al comunicarse con la API de Google AI:", error);
        res.status(500).json({
            error: "Error interno del servidor al procesar la consulta.",
        });
    }
};

// Función para obtener todas las consultas guardadas
export const getAllQueries = async (req, res) => {
    try {
        const queries = await Query.find();
        res.status(200).json(queries);
    } catch (error) {
        console.error("Error al obtener las consultas:", error);
        res.status(500).json({
            error: "Error interno del servidor al obtener las consultas.",
        });
    }
};
