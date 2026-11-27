import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Recupera la sesión guardada en el navegador para que no se pierda al recargar la página
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('auth_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = async (usernameInput, emailInput) => { // 👈 Recibe los datos introducidos en los inputs del formulario de login
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users'); // 👈 Consulta a la API la lista de usuarios disponibles
      const users = await response.json();

      const foundUser = users.find(
        u => u.username.toLowerCase() === usernameInput.trim().toLowerCase() && // 👈 Compara el primer campo de la API con el primer input del usuario
            u.email.toLowerCase() === emailInput.trim().toLowerCase() // 👈 Compara el segundo campo de la API con el segundo input del usuario
      );

      if (foundUser) {
        setUser(foundUser); // Guarda el usuario encontrado en el estado global
        localStorage.setItem('auth_user', JSON.stringify(foundUser)); // Guarda el usuario en el navegador para mantener la sesión abierta
        return true;
      } else {
        alert('Usuari o email incorrectes'); // 👈 Muestra una alerta si las credenciales introducidas no coinciden
        return false;
      }
    } catch (error) {
      console.error('Error en el login:', error);
      alert('Error de connexió');
      return false;
    }
  };

  // Cierra la sesión limpiando tanto el estado como los datos guardados en el navegador
  const logout = () => {
    setUser(null);
    localStorage.removeItem('auth_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}