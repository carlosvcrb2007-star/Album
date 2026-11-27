import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

// Busca el div con id="root" en index.html y monta toda la aplicación React dentro de él
createRoot(document.getElementById('root')).render(
  // Habilita el sistema de navegación por URLs (Routes y Link) en toda la aplicación
  <BrowserRouter>
    {/* Activa comprobaciones adicionales de desarrollo en React para detectar errores */}
    <StrictMode>
      {/* Carga el componente principal de la aplicación */}
      <App />
    </StrictMode>
  </BrowserRouter>
)