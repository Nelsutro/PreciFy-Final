import { createContext, useEffect, useState } from "react";
import { solicitudRegistro, solicitudLogin, verificarToken } from "../api/auth";
import { useContext } from "react";
import Cookies from "js-cookie";

export const AuthContext = createContext();

export const useAuth = () => {
    //modulo para no estar importando AuthContent y useContext
    const contexto = useContext(AuthContext);

    if (!contexto) {
        throw new Error("useAuth debe estar dentro de un AuthProvider");
    }
    return contexto;
};

export const AuthProvider = ({ children }) => {
    //Componente que engloba a otro
    const [usuario, setUsuario] = useState(null);
    const [autenticado, setAutenticado] = useState(false);
    const [errores, setErrores] = useState([]);
    const limpiarErrores = () => setErrores([]);
    const [cargador, setCargador] = useState(true);

    const registro = async (usuario) => {
        try {
            const res = await solicitudRegistro(usuario);
            console.log(res.data);
            setUsuario(res.data);
            setAutenticado(true);
        } catch (error) {
            setErrores(error.response.data);
        }
    };

    const login = async (usuario) => {
        try {
            const res = await solicitudLogin(usuario);
            setUsuario(res.data);
            setAutenticado(true);
            console.log(res.data);
        } catch (error) {
            console.log(error.response.data);
            setErrores(error.response.data);
        }
    };

    const logout = () => {
        Cookies.remove("token");
        setAutenticado(false);
        setUsuario(null);
    };

    useEffect(() => {
        //Carga el componente
        async function revisarLogin() {
            const cookies = Cookies.get(); //Recupera el token

            if (!cookies.token) {
                //Si no existe token se establece el estado de autenticación en falso y el usuario en null
                setAutenticado(false);
                setCargador(false);
                return setUsuario(null);
            }
            try {
                const res = await verificarToken(cookies.token); 
                console.log(res)//Verifica los datos asociados al token

                if (!res.data) {
                    //Si no encuentra ningun dato asociado al token establece la autenticación en falso
                    setAutenticado(false);
                    setCargador(false);
                    return;
                }
                //Si encuentra datos asociados al token, establece el estado de autenticación en true y asigna los datos al estado de usuario
                setAutenticado(true);
                setUsuario(res.data);
                setCargador(false);
            } catch (error) {
                setAutenticado(false);
                setUsuario(null);
                setCargador(false);
            }
        }
        revisarLogin();
    }, []);

    return (
        <AuthContext.Provider
            value={{
                registro,
                login,
                limpiarErrores,
                logout,
                usuario,
                autenticado,
                errores,
                cargador,
                setUsuario,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
