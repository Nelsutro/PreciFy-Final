import { TOKEN_SECRET } from "../config.js";
import jwt from "jsonwebtoken";

export function crearTokenAcceso(usuario) {
    return new Promise((resolve, reject) => {
        jwt.sign(
            usuario,
            TOKEN_SECRET,
            {
                expiresIn: "1d",
            },
            (error, token) => {
                if (error) reject(error);
                resolve(token);
            }
        );
    });
}
