import { useState } from "react";
import { db } from "../../config/firebase.js";
import { collection, getDocs } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import bcrypt from "bcryptjs";
import { useAuth } from "../context/AuthContext";
import "../../styles/Login.css"; // Asegúrate de tener un archivo CSS para estilos

function Log() {
    const [email, setEmail] = useState("");
    const [password, setPass] = useState("");
    const navigate = useNavigate();
    const { login } = useAuth(); // 👈 Importante

    const clearForm = () => {
        setEmail("");
        setPass("");
    };

    const handleLogin = async () => {
        if (!email || !password) {
            alert("Por favor ingresá correo y contraseña");
            return;
        }

        try {
            const usersSnapshot = await getDocs(collection(db, "registro"));
            const users = usersSnapshot.docs.map((doc) => doc.data());

            const userFound = users.find((user) => user.email === email);

            if (!userFound) {
                alert("Correo no registrado");
                return;
            }

            const passwordMatch = bcrypt.compareSync(password, userFound.password);

            if (passwordMatch) {
                alert("¡Ingreso exitoso!");
                clearForm();
                login(); // 👈 Marca como logueado
                navigate("/home");
            } else {
                alert("Contraseña incorrecta");
            }
        } catch (error) {
            console.error("Error al iniciar sesión:", error);
            alert("Hubo un error al intentar ingresar");
        }
    };

    return (
        <div className="log-container">
            <form onSubmit={(e) => e.preventDefault()}>
                <input
                    name="email"
                    placeholder="Correo"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    name="password"
                    placeholder="Contraseña"
                    type="password"
                    value={password}
                    onChange={(e) => setPass(e.target.value)}
                />

                <button type="button" onClick={handleLogin}>
                    Ingresar
                </button>

                <a href="/registro">Registrarse</a>

            </form>
        </div>
    );
}

export default Log;
