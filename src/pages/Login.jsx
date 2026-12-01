import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import fondo from "../assets/fondo.avif";
import { API } from "../config";
import { destinoPorTipo } from "../utils/rutas";

function Login() {
  const navigate = useNavigate();

  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Si ya hay sesión iniciada, no mostrar el login: mandar a su pantalla
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const u = JSON.parse(localStorage.getItem("usuario"));
      navigate(destinoPorTipo(u?.tipo), { replace: true });
    } catch {
      // datos dañados: limpiar y quedarse en el login
      localStorage.removeItem("token");
      localStorage.removeItem("usuario");
      localStorage.removeItem("permisos");
    }
  }, [navigate]);

  const iniciarSesion = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API}/api/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ usuario, password })
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "No se pudo iniciar sesión");
        return;
      }

      // guardar sesión
      localStorage.setItem("token", data.token);
      localStorage.setItem("usuario", JSON.stringify(data.usuario));
      localStorage.setItem("permisos", JSON.stringify(data.permisos));

      // redirección (replace: el login ya no queda en el historial)
      navigate(destinoPorTipo(data.usuario.tipo), { replace: true });

    } catch (err) {
      if (err instanceof SyntaxError) {
        setError("El servidor no respondió correctamente. Inténtalo de nuevo en unos segundos.");
      } else {
        setError("No se pudo conectar con el servidor. Revisa tu conexión a internet.");
      }
    }
  };

  return (
    <div
      className="login-page"
      style={{
        backgroundImage: `url(${fondo})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
      }}
    >

      {/* BOTÓN REGRESAR */}
      <button className="btn-back" onClick={() => navigate("/")}>
        Regresar
      </button>

      <div className="login-box">

        <h2>INICIAR SESIÓN</h2>

        {error && <p className="error">{error}</p>}

        <form onSubmit={iniciarSesion}>

          <input
            type="text"
            placeholder="Usuario"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Iniciar sesión</button>

          <button type="button" onClick={() => navigate("/registro")}>
            Registrarse
          </button>

        </form>

      </div>
    </div>
  );
}

export default Login;