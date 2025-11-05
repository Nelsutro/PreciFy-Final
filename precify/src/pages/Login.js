import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

import "../styles/login.css";
import { useAuth } from "../context/AuthContext";

const Login = () => {
    const { register, handleSubmit, formState: {errors}, watch } = useForm();
    const {
        login,
        autenticado,
        errores: errorLogin,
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
            if (errorLogin.length > 0) limpiarErrores();
        });
        return () => subscription.unsubscribe();
    }, [watch, errorLogin, limpiarErrores]);

    return (
        <div className="login-page-container">
            <div className="login-card">
                <h1 className="login-heading">Login</h1>

                {errorLogin.length > 0 && (
                    <div className="login-error-container">
                        {errorLogin.map((error, i) => (
                            <div key={i}>
                                {"- "}
                                {error}
                            </div>
                        ))}
                    </div>
                )}

                <form
                    onSubmit={handleSubmit((data) => {
                        login(data);
                    })} noValidate
                >
                    <div className="form-group">
                        <label htmlFor="correo">Correo electrónico:</label>
                        <input
                            type="email"
                            {...register("correo", { required: true })}
                            placeholder="Correo electrónico"
                        />
                        {errors.correo && (
                            <p className="login-error-message">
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
                            <p className="login-error-message">
                                Contraseña requerida
                            </p>
                        )}
                    </div>

                    <div className="button-container">
                        <button type="submit" className="login-button">
                            Iniciar Sesión
                        </button>
                    </div>
                </form>

                <p className="signup-text">
                    ¿No tienes una cuenta registrada?{" "}
                    <Link to="/registro">Registrarse</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
