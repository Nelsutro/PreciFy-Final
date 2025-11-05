import jwt from "jsonwebtoken";
import { TOKEN_SECRET } from "../config.js";

export const requerirAutenticacion = (req, res, next) => {
    const {token} = req.cookies;

    if (!token)
        return res.status(401).json({
            mensaje: "No hay token. Autorización denegada"
        });

    jwt.verify(token, TOKEN_SECRET, (error, usuario) => {
        if (error)
            return res.status(403).json({
                mensaje: "Token inválido"
            });
        
        req.usuario = usuario;

        next();
    })
}