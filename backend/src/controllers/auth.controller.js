import Usuario from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { crearTokenAcceso } from "../libs/jwt.js";
import jwt from "jsonwebtoken";
import { TOKEN_SECRET } from "../config.js";

//Módulo de registro de usuario
export const registro = async (req, res) => {
    const { nombre, usuario, correo, contrasenia } = req.body;

    try {
        const correoEncontrado = await Usuario.findOne({ correo }); //Busca en la base de datos si existe el correo
        if (correoEncontrado)
            return res.status(400).json(["El correo ya está en uso."]);

        const usuarioEncontrado = await Usuario.findOne({ usuario }); //Busca en la base de datos si existe el usuario
        if (usuarioEncontrado)
            return res
                .status(400)
                .json(["El nombre de usuario ya está en uso."]);

        const hashContrasenia = await bcrypt.hash(contrasenia, 10); //Variable que contiene la contraseña hasheada

        const nuevoUsuario = new Usuario({
            nombre,
            usuario,
            correo,
            contrasenia: hashContrasenia,
        }); //Creación usuario

        const usuarioGuardado = await nuevoUsuario.save(); //Guardar usuario en la base de datos
        const token = await crearTokenAcceso({ id: usuarioGuardado._id }); //Creación token con id del usuario

        res.cookie("token", token); //Creación cookie con el token del usuario
        res.json({
            id: usuarioGuardado._id,
            usuario: usuarioGuardado.usuario,
            correo: usuarioGuardado.correo,
            fechaRegistro: usuarioGuardado.fechaRegistro,
            fechaCambioContrasenia: usuarioGuardado.fechaCambioContrasenia,
        });
    } catch (error) {
        res.status(500).json({
            mensaje: error.message,
        });
    }
};

//Módulo de inicio de sesión
export const login = async (req, res) => {
    const { correo, contrasenia } = req.body;

    try {
        const usuarioEncontrado = await Usuario.findOne({ correo }); //Busca en la base de datos el usuario correspondiente al correo

        //Si no se encuentra usuario
        if (!usuarioEncontrado)
            return res.status(400).json(["Credenciales inválidas"]);

        const coincidenciaContrasenias = await bcrypt.compare(
            contrasenia,
            usuarioEncontrado.contrasenia
        ); //Compara la contraseña ingresada con la contraseña almacenada en la BD

        //Si las contraseñas no coinciden
        if (!coincidenciaContrasenias)
            return res.status(400).json(["Credenciales inválidas"]);

        const token = await crearTokenAcceso({ id: usuarioEncontrado._id }); //Creación del token de acceso del usuario

        res.cookie("token", token); //Creación cookie con el token de acceso
        res.json({
            id: usuarioEncontrado._id,
            usuario: usuarioEncontrado.usuario,
            correo: usuarioEncontrado.correo,
            fechaCambioContrasenia: usuarioEncontrado.fechaCambioContrasenia,
            especializacion: usuarioEncontrado.especializacion,
            experiencia: usuarioEncontrado.experiencia,
            tecnologias: usuarioEncontrado.tecnologias,
            frameworks: usuarioEncontrado.frameworks,
        });
    } catch (error) {
        res.status(500).json({
            mensaje: error.message,
        });
    }
};

//Módulo de cierre de sesión
export const logout = (req, res) => {
    res.cookie("token", "", {
        expires: new Date(0),
    }); //Se elimina la cookie
    return res.sendStatus(200);
};

//Módulo de perfil usuario
export const perfil = async (req, res) => {
    const usuarioEncontrado = await Usuario.findById(req.usuario.id); //Busca el usuario en la BD

    //Si no encuentra el usuario
    if (!usuarioEncontrado)
        return res.status(400).json({
            mensaje: "Usuario no encontrado",
        });

    return res.json({
        id: usuarioEncontrado._id,
        usuario: usuarioEncontrado.usuario,
        correo: usuarioEncontrado.correo,
        fechaCambioContrasenia: usuarioEncontrado.fechaCambioContrasenia,
        especializacion: usuarioEncontrado.especializacion,
        experiencia: usuarioEncontrado.experiencia,
        tecnologias: usuarioEncontrado.tecnologias,
        frameworks: usuarioEncontrado.frameworks,
    });
};

export const verificarToken = async (req, res) => {
    const { token } = req.cookies;

    if (!token)
        return res.status(401).json({
            message: "Unauthorized",
        });

    jwt.verify(token, TOKEN_SECRET, async (error, usuario) => {
        if (error)
            return res.status(401).json({
                message: "Unauthorized",
            });
        const usuarioEncontrado = await Usuario.findById(usuario.id);

        if (!usuarioEncontrado)
            return res.status(401).json({
                message: "Unauthorized"
            });

        return res.json({
            id: usuarioEncontrado._id,
            usuario: usuarioEncontrado.usuario,
            correo: usuarioEncontrado.correo,
            especializacion: usuarioEncontrado.especializacion,
            experiencia: usuarioEncontrado.experiencia,
            tecnologias: usuarioEncontrado.tecnologias,
            frameworks: usuarioEncontrado.frameworks,
        });
    });
};

// 
export const actualizarPerfil = async (req, res) => {
    try {
        const { especializacion, experiencia, tecnologias, frameworks } = req.body;
        
        const userId = req.usuario.id;

        const usuarioActualizado = await Usuario.findByIdAndUpdate(
            userId,
            { especializacion, experiencia, tecnologias, frameworks },
            { new: true }
        );

        if (!usuarioActualizado) return res.status(404).json({ message: "Usuario no encontrado" });

        return res.json(usuarioActualizado);

    } catch (error) {
        return res.status(500).json({ message: "Error en el servidor", error: error.message });
    }
};