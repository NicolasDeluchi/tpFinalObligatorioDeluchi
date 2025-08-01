import { useState } from "react";
import { db } from "../../config/firebase.js";
import { useNavigate } from "react-router-dom";
import { collection, addDoc, query, where, getDocs } from "firebase/firestore";
import bcrypt from "bcryptjs";
import "../../styles/Register.css"; // Asegúrate de tener un archivo CSS para estilos

function Registro() {
    const [name, setName] = useState("");
    const [surname, setSurname] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPass] = useState("");
    const [confPass, setConfPass] = useState("");
    const navigate = useNavigate();

    const clearForm = () => {
        setName("");
        setSurname("");
        setEmail("");
        setPhone("");
        setPass("");
        setConfPass("");
    };

    const registroRef = collection(db, "registro");

    const createRegistro = async () => {
        if (!name || !surname || !email || !phone || !password || !confPass) {
            alert("Por favor completá todos los campos");
            return;
        }

        if (password !== confPass) {
            alert("Las contraseñas no coinciden");
            return;
        }

        try {
            const salt = bcrypt.genSaltSync(10);
            const q = query(registroRef, where("email", "==", email));
            const querySnapshot = await getDocs(q);
            if (!querySnapshot.empty) {
                alert("El correo ya está registrado");
                return;
            }

            const hashedPassword = bcrypt.hashSync(password, salt);
            const userData = {
                name,
                surname,
                email,
                phone,
                password: hashedPassword,
                createdAt: new Date(),
            };

            await addDoc(registroRef, userData);
            alert("Registro exitoso");
            clearForm();
            navigate("/"); // Redirige al login después del registro

        } catch (error) {
            console.error("Error al registrar usuario:", error);
            alert("Hubo un error al registrar");
        }
    };

    return (
    <div className="registro-container">
        <form onSubmit={(e) => e.preventDefault()}>
            <input
                name="name"
                placeholder="Nombre"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <input
                name="surname"
                placeholder="Apellido"
                type="text"
                value={surname}
                onChange={(e) => setSurname(e.target.value)}
            />
            <input
                name="email"
                placeholder="Correo"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input
                name="phone"
                placeholder="Teléfono"
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
            />
            <input
                name="password"
                placeholder="Contraseña"
                type="password"
                value={password}
                onChange={(e) => setPass(e.target.value)}
            />
            <input
                name="confPass"
                placeholder="Confirmar Contraseña"
                type="password"
                value={confPass}
                onChange={(e) => setConfPass(e.target.value)}
            />

            <button type="button" onClick={createRegistro}>
            Registrarse
            </button>
        </form>
    </div>
    );
    }

export default Registro;
