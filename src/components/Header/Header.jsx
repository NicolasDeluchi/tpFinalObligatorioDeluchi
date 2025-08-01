import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";  // no olvides importar useAuth
import { useNavigate } from "react-router-dom";
import "./Header.css"

const Header = () => {
    const { isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    if (!isAuthenticated) return null;
        const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <header>
            <nav>
            <ul>
                <li><Link to="/home">Home</Link></li>
                <li><Link to="/registro">Registro</Link></li>
                <li><button onClick={handleLogout}>Cerrar Sesión</button></li>
            </ul>
            </nav>
        </header>
    );
};

export default Header;
