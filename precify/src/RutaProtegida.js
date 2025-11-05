import { Navigate, Outlet } from "react-router";
import { useAuth } from "./context/AuthContext";

function RutaProtegida() {
    const { cargador, autenticado } = useAuth();

    if (cargador) return <h1>Cargando...</h1>;
    if (!cargador && !autenticado) return <Navigate to="/login" replace />;

    return <Outlet />;
}

export default RutaProtegida;
