import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Home from "./pages/Home";
import Calculo from "./pages/Calculo";
import Perfil from "./pages/Perfil";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import NavBar from "./components/NavBar";
import RutaProtegida from "./RutaProtegida";
import useDarkMode from "./components/DarkMode";

const App = () => {
    useDarkMode(".app-container");
    return (
        <AuthProvider>
            <BrowserRouter>
                <div className="app-container">
                    <NavBar />
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/Login" element={<Login />} />
                        <Route path="/Registro" element={<Registro />} />

                        <Route element={<RutaProtegida />}>
                            <Route path="/Calculo" element={<Calculo />} />
                            <Route path="/Perfil" element={<Perfil />} />
                        </Route>
                    </Routes>
                </div>
            </BrowserRouter>
        </AuthProvider>
    );
};

export default App;
