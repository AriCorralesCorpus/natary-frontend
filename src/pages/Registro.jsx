import { useState } from "react";
import { useNavigate } from "react-router-dom";
import fondo from "../assets/fondo.avif";
import { API } from "../config";
function Registro(){

    const navigate = useNavigate();

    const [usuario, setUsuario] = useState("");
const [password, setPassword] = useState("");

const [nombre, setNombre] = useState("");
const [apellidoP, setApellidoP] = useState("");
const [apellidoM, setApellidoM] = useState("");
const [telefono, setTelefono] = useState("");
const [correo, setCorreo] = useState("");
    const [mensaje, setMensaje] = useState("");

    const registrar = async(e)=>{
        e.preventDefault();

        try{

            const res = await fetch(`${API}/api/registro`, {
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
    usuario,
    password,
    nombre,
    apellidoP,
    apellidoM,
    telefono,
    correo
})
            });


            const data = await res.json();


            if(!res.ok){
                setMensaje(data.message);
                return;
            }


            setMensaje("Usuario registrado correctamente");


            setTimeout(()=>{
                navigate("/login");
            },1500);


        }catch(error){
    setMensaje("No se pudo conectar con el servidor. Revisa tu conexión a internet e inténtalo de nuevo.");
}

    };


    return(
        <div className="login-page"
        style={{ backgroundImage: `url(${fondo})`, backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat", minHeight: "100vh", }}>


            <button
            className="btn-back"
            onClick={()=>navigate("/")}
            >
                Regresar
            </button>


            <div className="login-box">

                <h2>REGISTRO</h2>


                {mensaje &&
<p className={mensaje.includes("correctamente") ? "ok" : "error"}>{mensaje}</p>
}


                <form onSubmit={registrar}>

<input type="text" placeholder="Nombre" value={nombre} required onChange={(e)=>setNombre(e.target.value)} />

<input
type="text"
placeholder="Apellido paterno"
value={apellidoP}
required
onChange={(e)=>setApellidoP(e.target.value)}
/>

<input
type="text"
placeholder="Apellido materno"
value={apellidoM}
onChange={(e)=>setApellidoM(e.target.value)}
/>

<input
type="tel"
inputMode="numeric"
placeholder="Teléfono (10 d[igitos)"
value={telefono}
maxLength={10}
pattern="[0-9]{10}"
title="Escribe 10 digitos, solo numeros"
required
onChange={(e)=>setTelefono(e.target.value.replace(/\D/g, ""))}
/>

<input
type="email"
placeholder="Correo"
value={correo}
required
onChange={(e)=>setCorreo(e.target.value)}
/>
                    <input
                    type="text"
                    placeholder="Usuario"
                    value={usuario}
                    required
                    onChange={(e)=>setUsuario(e.target.value)}
                    />


                    <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    required
                    onChange={(e)=>setPassword(e.target.value)}
                    />


                    <button type="submit">
                        Registrarse
                    </button>


                </form>

            </div>

        </div>
    );

}


export default Registro;