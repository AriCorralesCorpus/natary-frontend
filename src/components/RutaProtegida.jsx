import { Navigate } from "react-router-dom";
import { rolDe, destinoPorTipo } from "../utils/rutas";

function RutaProtegida({ children, rolPermitido, permitirInvitado = false }) {

    let usuario = null;
    try {
        usuario = JSON.parse(localStorage.getItem("usuario"));
    } catch {
        usuario = null;
    }

    const token = localStorage.getItem("token");

    // Sin sesión
    if (!usuario || !token) {
        if (permitirInvitado) return children;
        return <Navigate to="/login" replace />;
    }

    const rolUsuario = rolDe(usuario);

    // Con sesión pero rol equivocado: lo manda a SU pantalla
    if (rolUsuario !== Number(rolPermitido)) {
        return <Navigate to={destinoPorTipo(rolUsuario)} replace />;
    }

    return children;
}

export default RutaProtegida;