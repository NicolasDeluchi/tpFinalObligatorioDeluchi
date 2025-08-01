import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "../components/context/AuthContext";
import Header from "../components/Header/Header";
import Log from "../components/Login/Log";
import Registro from "../components/Register/Registro";
import Home from "../components/Main/Main";


export const Router = () => {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Header />
                <Routes>
                    <Route path="/" element={<Log />} />
                    <Route path="/registro" element={<Registro />} />
                    <Route path="/home" element={<Home />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
};
