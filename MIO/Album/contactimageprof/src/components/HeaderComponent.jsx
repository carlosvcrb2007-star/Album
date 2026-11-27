import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './HeaderComponent.css';

function HeaderComponent(){
    const { user, logout } = useAuth(); // Extrae el usuario actual y la función de cerrar sesión del contexto
    const navigate = useNavigate(); // Inicializa el hook para redirigir a otra página por código

    const handleLogout = () => {
        logout(); // Borra la sesión del usuario
        navigate('/'); // Redirige a la página principal
    };

    return(
        <header className="main-header">
            <div className="header-brand">
                {/* 👈 Muestra el título principal de la aplicación en la cabecera */}
                <h2>Notes App</h2>
            </div>
            
            <nav>
                <ul className="nav-list">
                    <li><Link to ="/" className="link">Home</Link></li>
                    {/* 👈 Enlace de navegación pública visible para todos los usuarios */}
                    <li><Link to ="/albums" className="link">Albums</Link></li>
                    {/* 👈 Enlace de navegación pública visible para todos los usuarios */}
                    <li><Link to ="/posts" className="link">Posts</Link></li>

                    
                    <li><Link to ="/users" className="link">Usuarios</Link></li>
                    {/* Renderizado condicional: comprueba si hay un usuario logueado */}
                    {user ? (
                        <>
                            {/* 👈 Enlace privado visible solo cuando el usuario ha iniciado sesión */}
                            <li><Link to ="/users" className="link">Usuarios</Link></li>
                            {/* 👈 Enlace privado visible solo cuando el usuario ha iniciado sesión */}
                            <li><Link to ="/todos" className="link">Todo</Link></li>
                            {/* 👈 Saluda mostrando la propiedad del nombre o identificador del usuario logueado */}
                            <span className="user-greeting">Hola, <strong>{user.name}</strong></span>
                            <button className="logout-btn" onClick={handleLogout}>Cerrar Sesión</button>
                        </>
                    ) : (
                        <Link to="/users" className="login-link">Iniciar Sessió</Link>
                    )}
                </ul>
            </nav>
        </header>
    );
}

export default HeaderComponent;