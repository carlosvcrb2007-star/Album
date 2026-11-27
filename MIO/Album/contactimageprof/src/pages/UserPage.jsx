import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import './UserPage.css'; // 👈 Importa la hoja de estilos específica de esta página

function UserPage() {      // 👈 Define el componente de perfil y login (renombrar si en el examen se llama LoginPage o ProfilePage)
    const { user, login, logout } = useAuth();     // Extrae el usuario actual y las funciones de login y logout del contexto de autenticación
    const { users } = useData();     // Extrae la lista completa de usuarios del contexto de datos globales
    const [usernameInput, setUsernameInput] = useState('');      // 👈 Guarda lo que el usuario escribe en el primer campo del login
    const [emailInput, setEmailInput] = useState('');       // 👈 Guarda lo que el usuario escribe en el segundo campo del login (ej: passwordInput si cambia)

    // Gestiona el envío del formulario de inicio de sesión
    const handleLogin = (e) => {
        e.preventDefault();                   // Evita que la página se recargue al enviar el formulario
        if (usernameInput && emailInput) {    // 👈 Comprueba que ambos campos obligatorios estén rellenos
            login(usernameInput, emailInput); // 👈 Envía ambos valores a la función login del AuthContext
        }
    };

    // CASO 1: Si el usuario YA ha iniciado sesión, muestra sus datos personales
    if (user) {
        // Busca el objeto completo del usuario en la lista global comparando por su identificador único
        const fullData = users.find(u => u.username.toLowerCase() === user.username.toLowerCase()) || user; // 👈 Compara el campo identificador de la API (ej: u.id === user.id o u.email === user.email)

        return (
            <div className="page-container">
                <h2>El meu Perfil</h2>
                {/* 👈 Muestra las propiedades básicas del usuario según las claves del JSON de la nueva API */}
                <p>Id: {fullData.id || user.id}</p>
                <p>Nom: {fullData.name || user.username}</p>
                <p>Email: {fullData.email || user.email}</p>
                <p>Telèfon: {fullData.phone || user.phone}</p>
                <p>Web: {fullData.website || 'N/A'}</p>

                {/* 👈 Bloque condicional para sub-objetos anidados del usuario (adaptar propiedades o borrar si la nueva API no tiene dirección) */}
                {fullData.address && (
                    <div className="info-group">
                        <h3>Adreça:</h3>
                        <p>Carrer: {fullData.address.street}, {fullData.address.suite}</p>
                        <p>Ciutat: {fullData.address.city} (Codi Postal: {fullData.address.zipcode})</p>
                        
                        {fullData.address.geo && (
                            <p><strong>Coordenades (Lat/Lng):</strong> {fullData.address.geo.lat} / {fullData.address.geo.lng}</p>
                        )}
                    </div>
                )}

                {/* 👈 Segundo bloque condicional para otro sub-objeto anidado (adaptar propiedades o borrar si la nueva API no tiene empresa) */}
                {fullData.company && (
                    <div className="info-group">
                        <h3>Empresa:</h3>
                        <p>Nom: {fullData.company.name}</p>
                        <p>Eslogan: {fullData.company.catchPhrase}</p>
                        <p>BS: {fullData.company.bs}</p>
                    </div>
                )}

                <button onClick={logout}>Tancar Sessió</button>
            </div>
        );
    } // SE CIERRA E IF DE SI ESTAS LOGEADO



    // CASO 2: Si NO ha iniciado sesión, muestra el formulario de acceso
    return (
        <div className="page-container">
            <h2>Iniciar Sessió</h2>
            <form onSubmit={handleLogin}>
                
                {/* 👈 Primer input del login*/}
                <input type="text" placeholder="Username" value={usernameInput} onChange={(e) => setUsernameInput(e.target.value)} required />
                
                {/* 👈 Segundo input del login: ajustar type (ej: password o text) */}
                <input type="email" placeholder="Email" value={emailInput} onChange={(e) => setEmailInput(e.target.value)} required />
                <button type="submit">Entrar</button>
            </form>


            <hr />


            <div className="users-public-list">
                {users.map((u) => (
                    <div key={u.id} className="user-public-card">
                        <p><strong>Username:</strong> {u.username}</p>
                        <p><strong>Telèfon:</strong> {u.phone}</p>
                        <p><strong>Web:</strong> {u.website}</p>
                        {u.company && (
                            <div className="info-group">
                                <p><strong>Empresa:</strong> {u.company.name}</p>
                                <p><strong>Eslogan:</strong> {u.company.catchPhrase}</p>
                                <p><strong>BS:</strong> {u.company.bs}</p>
                            </div>
                        )}
                        <hr />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default UserPage; // 👈 Exporta el componente con su nombre correspondiente