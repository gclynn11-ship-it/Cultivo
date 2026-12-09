import React from "react";
import { Link, useNavigate, useLocation} from "react-router-dom";

export default function Headers(){
    const navigate = useNavigate();
    const location = useLocation();
    const usuarioGuardado= sessionStorage.getItem('usuario');
    const usuario= usuarioGuardado ? JSON.parse(usuarioGuardado) : null;
    const handleLogout = () => {
        sessionStorage.removeItem('usuario');
        navigate('/login');
    };
    return(
        <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm stick-top">
            <div className="container">
                <Link className="navbar-brand d-flex align-items-center grap-3" to="/">
                <img src="logo.jpg" alt="CECYTEM logo" height="45"/>
                <div>
                    <div className="fw-bold text-primary lh-1 fs-6">CECYTEM Plantel Jocotitlán</div>
                    <small className="text-success fw-semibol">Cultivo Vertical Santiago Casandejé</small>
                </div>
                </Link>
                <div className="d-flex aling-items-center gap-2">
                    {usuario ? ( 
                        <>
                        <span className="me-2 text-secondary fw-semibol small">
                            👤Hola, {usuario.username}
                        </span>
                        <Link to="/panel" className={`btn btn-sn fw-semibol ${location.pathname === '/panel' ? 'btn-success' : 'btn-outline-success'}`}>🌱 Cultivos</Link>
                        <Link to="/riego" className={`btn btn-sn fw-semibol ${location.pathname === '/riego' ? 'btn-primary' : 'btn-outline-primary'}`}>💧 Riego</Link>
                        <Link to="/Gastos" className={`btn btn-sn fw-semibol ${location.pathname === '/gastos' ? 'btn-primary' : 'btn-outline-primary'}`}>💰Gastos</Link>
                        <Link to="/cosecha" className={`btn btn-sn fw-semibol ${location.pathname === '/cosecha' ? 'btn-primary' : 'btn-outline-primary'}`}>🌾Cosecha</Link>
                        <Link to="/reporte" className={`btn btn-sn fw-semibol ${location.pathname === '/reporte' ? 'btn-primary' : 'btn-outline-primary'}`}>📊Reporte</Link>
                        <button onClick={handleLogout} className="btn btn-outline-danger fw-semibold btn-sm">
                            Cerrar Sesión
                        </button>
                        </>
                        ):(
                            <>
                            <Link to="/login" className="btn btn-outline-primary fw-semibold">Iniciar Sesión</Link>
                            <Link to="/registro" className="btn btn-success fw-semibol">Registrate</Link>
                            </>
                        )}
                    
                </div>
            </div>
        </nav>
    )
}