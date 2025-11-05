import React, { useEffect } from "react";
import { useForm } from "react-hook-form"; // 1. Importamos las herramientas para el formulario
import { useAuth } from "../context/AuthContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faUserCircle,
    faKey,
} from "@fortawesome/free-solid-svg-icons";
import "../styles/perfil.css";
import { solicitudActualizarPerfil } from "../api/auth"; // 2. Importamos la función de la API

const Perfil = () => {
    const { register, handleSubmit, setValue } = useForm();
    const { usuario, setUsuario } = useAuth();

    const [showPasswordModal, setShowPasswordModal] = React.useState(false);

    useEffect(() => {
        const { especializacion, experiencia, tecnologias, frameworks } =
            usuario;
        setValue("especializacion", especializacion || "");
        setValue("experiencia", experiencia || "");
        setValue("tecnologias", (tecnologias || []).join(", "));
        setValue("frameworks", (frameworks || []).join(", "));
    }, [usuario, setValue]);

    const onSubmit = handleSubmit(async (data) => {
        try {
            // Preparamos los datos para enviar, convirtiendo los strings en arrays
            const datosAEnviar = {
                ...data,
                tecnologias: data.tecnologias
                    .split(",")
                    .map((item) => item.trim())
                    .filter(Boolean),
                frameworks: data.frameworks
                    .split(",")
                    .map((item) => item.trim())
                    .filter(Boolean),
            };

            const res = await solicitudActualizarPerfil(datosAEnviar);

            // Actualizamos el estado global del usuario para que se refleje en toda la app
            setUsuario(res.data);

            alert("¡Perfil actualizado con éxito!");
        } catch (error) {
            console.error("Error al actualizar el perfil:", error);
            alert("Hubo un error al actualizar el perfil.");
        }
    });

    return (
        <>
            <div className="profile-container">
                {/* --- Tarjeta de perfil DINÁMICA --- */}
                <div className="profile-card">
                    <div className="profile-header">
                        <div className="profile-avatar">
                            <FontAwesomeIcon icon={faUserCircle} size="3x" />
                        </div>
                        <h2 id="user-name">{usuario?.usuario}</h2>
                        <p id="user-email">{usuario?.correo}</p>

                        <div className="profile-info" id="profile-info">
                            <div className="info-item">
                                <span className="info-label">
                                    Especialización:
                                </span>
                                <span id="info-specialization">
                                    {usuario?.especializacion || "-"}
                                </span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Experiencia:</span>
                                <span id="info-experience">
                                    {usuario?.experiencia || "-"}
                                </span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Tecnologías:</span>
                                <span id="info-technologies">
                                    {(usuario?.tecnologias || []).join(", ") ||
                                        "-"}
                                </span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Frameworks:</span>
                                <span id="info-frameworks">
                                    {(usuario?.frameworks || []).join(", ") ||
                                        "-"}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="profile-actions">
                        <button
                            id="change-password-btn"
                            className="btn btn-primary"
                            onClick={() => setShowPasswordModal(true)}
                        >
                            <FontAwesomeIcon icon={faKey} /> Cambiar Contraseña
                        </button>
                    </div>
                </div>

                {/* --- FORMULARIO CONECTADO --- */}
                <div className="questions-section">
                    <h2>Información de Servicios Freelance</h2>

                    {/* 6. Conectamos el formulario al handleSubmit */}
                    <form id="freelancer-form" onSubmit={onSubmit}>
                        <div className="form-group">
                            <label htmlFor="especializacion">
                                Especialización principal:
                            </label>
                            <select
                                id="especializacion"
                                className="form-control"
                                {...register("especializacion", {
                                    required: true,
                                })} // 7. Registramos el campo
                            >
                                <option value="" disabled>
                                    Selecciona tu especialidad
                                </option>
                                <option value="Desarrollo Frontend">
                                    Desarrollo Frontend
                                </option>
                                <option value="Desarrollo Backend">
                                    Desarrollo Backend
                                </option>
                                <option value="Full Stack">Full Stack</option>
                                <option value="Desarrollo Móvil">
                                    Desarrollo Móvil
                                </option>
                                <option value="Ciencia de Datos">
                                    Ciencia de Datos / IA
                                </option>
                                <option value="DevOps e Infraestructura">
                                    DevOps e Infraestructura
                                </option>
                                <option value="Ciberseguridad">
                                    Ciberseguridad
                                </option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="experiencia">
                                Años de experiencia:
                            </label>
                            <select
                                id="experiencia"
                                className="form-control"
                                {...register("experiencia", { required: true })} // 7. Registramos el campo
                            >
                                <option value="" disabled>
                                    Selecciona tus años de experiencia
                                </option>
                                <option value="0-1 años">0-1 años</option>
                                <option value="1-3 años">1-3 años</option>
                                <option value="4-6 años">4-6 años</option>
                                <option value="7-10 años">7-10 años</option>
                                <option value="+11 años">+11 años</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="tecnologias">
                                Tecnologías (separadas por coma):
                            </label>
                            <input
                                type="text"
                                id="tecnologias"
                                className="form-control"
                                placeholder="Ej: JavaScript, Python, Docker"
                                {...register("tecnologias")}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="frameworks">
                                Frameworks y herramientas (separadas por coma):
                            </label>
                            <input
                                type="text"
                                id="frameworks"
                                className="form-control"
                                placeholder="Ej: React, Node.js, AWS"
                                {...register("frameworks")} // 7. Registramos el campo
                            />
                        </div>

                        <button type="submit" className="btn btn-submit">
                            Guardar Perfil
                        </button>
                    </form>
                </div>
            </div>

            {/* ... (El modal de cambio de contraseña no se modifica) ... */}
            {showPasswordModal && (
                <div id="password-modal" className="modal">
                    {/* ... */}
                </div>
            )}
        </>
    );
};

export default Perfil;
