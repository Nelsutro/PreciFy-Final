import React, {useEffect} from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import "../styles/registro.css";

const Registro = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
        watch,
    } = useForm();
    const {
        registro,
        autenticado,
        errores: errorRegistro,
        limpiarErrores,
    } = useAuth();
    const navegar = useNavigate();

    useEffect(() => {
        //Limpia los errores al iniciar el componente
        limpiarErrores();
    }, []);

    useEffect(() => {
        //Redirige al inicio si es que el registro es correcto
        if (autenticado) navegar("/");
    }, [autenticado, navegar]);

    useEffect(() => {
        //Elimina los errores al interactuar con el formulario
        const subscription = watch(() => {
            if (errorRegistro.length > 0) limpiarErrores();
        });
        return () => subscription.unsubscribe();
    }, [watch, errorRegistro, limpiarErrores]);

    return (
        <div className="container-registro">
            <div className="card-registro">
                <h1>Registro</h1>

                {errorRegistro.length > 0 && (
                    <div className="register-error-container">
                        {errorRegistro.map((error, i) => (
                            <div key={i}>
                                {"- "}
                                {error}
                            </div>
                        ))}
                    </div>
                )}

                <form
                    onSubmit={handleSubmit(async (values) => {
                        registro(values);
                    })} noValidate
                >
                    <div className="form-group">
                        <label htmlFor="nombre">Nombre Completo</label>
                        <input
                            type="text"
                            {...register("nombre", { required: true })}
                            placeholder="Nombre completo"
                        />
                        {errors.nombre && (
                            <p className="register-error-message">
                                Nombre requerido
                            </p>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="usuario">Usuario</label>
                        <input
                            type="text"
                            {...register("usuario", { required: true })}
                            placeholder="Usuario"
                        />
                        {errors.usuario && (
                            <p className="register-error-message">
                                Usuario requerido
                            </p>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="correo">Correo electrónico:</label>
                        <input
                            type="email"
                            {...register("correo", { required: true })}
                            placeholder="Correo electrónico"
                        />
                        {errors.correo && (
                            <p className="register-error-message">
                                Correo electrónico requerido
                            </p>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="contrasenia">Contraseña:</label>
                        <input
                            type="password"
                            {...register("contrasenia", { required: true })}
                            placeholder="********"
                        />
                        {errors.contrasenia && (
                            <p className="register-error-message">
                                Contraseña requerida
                            </p>
                        )}
                    </div>

                    {/* <div className="form-group">
            <label htmlFor="confirmarContrasenia">Confirmar contraseña:</label>
            <input
              type="contrasenia"
              name="confirmarContrasenia"
              placeholder="********"
              value={formData.confirmarContrasenia}
              onChange={handleChange}
            />
            <p className="error-text">{formErrors.confirmarContrasenia}</p>
          </div> */}

                    <div className="button-container">
                        <button type="submit" className="register-button">
                            Registrarse
                        </button>
                    </div>
                </form>

                <p className="signin-text">
                    ¿Ya tienes una cuenta?{" "}
                    <Link to="/login">Iniciar Sesión</Link>
                </p>
            </div>
        </div>
    );
};

export default Registro;
