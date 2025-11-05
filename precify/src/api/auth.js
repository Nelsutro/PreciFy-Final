import axios from "./axios";

export const solicitudRegistro = (usuario) => axios.post(`/registro`, usuario);
export const solicitudLogin = (usuario) => axios.post(`/login`, usuario);
export const verificarToken = () => axios.get("/verificacion");
export const solicitudActualizarPerfil = (datosPerfil) => axios.put(`/perfil`, datosPerfil);
export const solicitudIA = (data) => axios.post(`/gemini`, data);

