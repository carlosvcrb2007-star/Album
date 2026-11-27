import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';

import HeaderComponent from './components/HeaderComponent';
import HomePage from './pages/HomePage';
import UserPage from './pages/UserPage'; // 👈 Importa la página de usuario/login (renombrar ruta o archivo si cambia)
import AlbumPage from './pages/AlbumPage'; // 👈 Importa la primera página pública (renombrar según la sección del examen)
import PostPage from './pages/PostPage'; // 👈 Importa la segunda página pública/mixta (renombrar según la sección del examen)
import TodoPage from './pages/TodoPage'; // 👈 Importa la página privada del usuario (renombrar según la sección del examen)

import './App.css';

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <HeaderComponent />
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            {/* 👈 Define la ruta URL y el componente para el perfil y formulario de login */}
            <Route path="/users" element={<UserPage />} />
            {/* 👈 Define la ruta URL y el componente para la primera sección pública */}
            <Route path="/albums" element={<AlbumPage />} />
            {/* 👈 Define la ruta URL y el componente para la segunda sección */}
            <Route path="/posts" element={<PostPage />} />
            {/* 👈 Define la ruta URL y el componente para la sección privada */}
            <Route path="/todos" element={<TodoPage />} />
          </Routes>
        </main>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;