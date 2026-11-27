import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import './HomePage.css';

function HomePage() {
    const { user } = useAuth(); // Obtiene el usuario actual del contexto de autenticación

    return (
        <div className="page-container">

            <h1>Benvingut al Portal de Gestió</h1>{/* 👈 Título principal de bienvenida de la aplicación */}

            {/* Renderizado condicional: muestra un bloque si es invitado (!user) y otro si ha iniciado sesión */}
            {!user ? (
                <div className="guest-banner">
                    <p>Estàs navegant com a convidat.</p>
                    
                    <Link to="/users">Iniciar Sessió</Link>{/* 👈 Enlace que lleva a la ruta de inicio de sesión */}
                </div>
            ) : (
                <div className="user-banner">
                    <p>Sessió iniciada com a: <strong>{user.username}</strong></p>{/* 👈 Muestra el identificador o nombre del usuario logueado según la propiedad de la API */}
                    
                    <Link to="/todos">Veure les meves tasques</Link>{/* 👈 Enlace directo a la sección privada principal del usuario logueado */}
                </div>
            )}
        </div>
    );
}

export default HomePage;