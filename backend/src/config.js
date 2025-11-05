import dotenv from "dotenv";

dotenv.config();

export const PORT = process.env.PORT || 4000;
export const TOKEN_SECRET = process.env.TOKEN_SECRET;
export const MONGODB_URI = process.env.MONGO_URI;

export const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:3000";

if (!TOKEN_SECRET) {
	console.warn("TOKEN_SECRET no está definido. Configúralo en el archivo .env.");
}

if (!MONGODB_URI) {
	console.warn("MONGODB_URI no está definido. Configúralo en el archivo .env.");
}