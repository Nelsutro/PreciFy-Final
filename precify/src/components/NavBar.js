import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faChartLine,
    faCalculator,
    faSignOutAlt,
    faUser,
} from "@fortawesome/free-solid-svg-icons";

import { Link, NavLink } from "react-router-dom";
import logo from "../img/logoprecify.jpeg";
import "../styles/navbar.css";
import { useAuth } from "../context/AuthContext";

function NavBar() {
    const { autenticado, logout } = useAuth();
    return (
        <nav>
            <div className="nav-brand">
                <img src={logo} alt="Logo PreciFy" className="logo-img" />
                <div className="brand-text">
                    <h1>
                        PRECI<span className="highlight">FY</span>
                    </h1>
                    <p className="tagline">Conoce tu valor</p>
                </div>
            </div>

            <div className="nav-center">
                <ul className="nav-links">
                    <li>
                        <NavLink to="/" className="nav-link">
                            <FontAwesomeIcon
                                icon={faChartLine}
                                className="nav-icon"
                            />
                            <span>Dashboard</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/Calculo" className="nav-link">
                            <FontAwesomeIcon
                                icon={faCalculator}
                                className="nav-icon"
                            />
                            <span>Cálculo Avanzado</span>
                        </NavLink>
                    </li>
                    {autenticado ? (
                        <></>
                    ) : (
                        <>
                            <li>
                                <NavLink to="/Login" className="nav-link">
                                    <FontAwesomeIcon
                                        icon={faCalculator}
                                        className="nav-icon"
                                    />
                                    <span>Iniciar Sesión</span>
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/Registro" className="nav-link">
                                    <FontAwesomeIcon
                                        icon={faCalculator}
                                        className="nav-icon"
                                    />
                                    <span>Registrarse</span>
                                </NavLink>
                            </li>
                        </>
                    )}
                </ul>
            </div>
            <div className="nav-right">
                <button id="modeToggle">🌗 Cambiar modo</button>
                {autenticado ? (
                    <>
                        <NavLink to="/Perfil" className="profile-link">
                            <div className="profile-badge">
                                <FontAwesomeIcon
                                    icon={faUser}
                                    className="profile-icon"
                                />
                            </div>
                        </NavLink>
                        <Link
                            className="logout-btn"
                            to="/"
                            onClick={() => {
                                logout();
                            }}
                        >
                            <FontAwesomeIcon icon={faSignOutAlt} />
                            Cerrar Sesión
                        </Link>
                    </>
                ) : (
                    <></>
                )}
            </div>
        </nav>
    );
}

export default NavBar;
