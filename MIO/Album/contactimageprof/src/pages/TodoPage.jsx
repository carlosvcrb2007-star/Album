import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import './TodoPage.css'; // 👈 Importa la hoja de estilos específica de esta página

function TodoPage() { // 👈 Define el componente de la página privada (renombrar según la sección del examen)
    const { user } = useAuth(); // Obtiene el usuario logueado para proteger la ruta y habilitar la carga
    const [todos, setTodos] = useState([]); // 👈 Crea el estado local para guardar la lista privada de elementos
    const [loading, setLoading] = useState(true);

    
    // Carga los datos de la API únicamente si hay un usuario autenticado
    useEffect(() => {
        if (user) {
            fetch('https://jsonplaceholder.typicode.com/todos?_limit=200') // 👈 Consulta a la API los elementos de esta sección (quitar ?_limit=200 si no aplica)
                .then(res => res.json())
                .then(data => {
                    setTodos(data); // 👈 Guarda los datos recibidos en el estado local
                    setLoading(false);
                })
                .catch(() => setLoading(false));
        }
    }, [user]);



    // Protección de ruta: bloquea el contenido si NO hay sesión iniciada
    if (!user) {
        return (
            <div className="page-container">
                <h2>Accés Restringit</h2>
                <p>Has d'estar autenticat per veure les teves tasques.</p>

                <Link to="/users">Anar al Login</Link>{/* 👈 Enlace que redirige a la ruta de inicio de sesión */}
            </div>
        );
    } //Cerrar if de si NO estas logeado

    if (loading) return <div>Carregant tasques...</div>;

    return (
        <div className="page-container">
            {/* 👈 Título principal visible en la parte superior de la página privada */}
            <h2>Llista de Tasques</h2>
            <ul>
                {/* 👈 Recorre la lista recibida (si en el examen piden filtrar solo las del usuario, usar: todos.filter(t => t.userId === user.id).map(...)) */}
                {todos.map(todo => (
                    <li key={todo.id}>
                        
                        {/* 👈 Marca o desmarca el checkbox según la propiedad booleana de la API*/}
                        <input type="checkbox" checked={todo.completed} readOnly />

                        {/* 👈 Muestra el texto o propiedad principal de cada elemento */}
                        <span>{todo.title}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TodoPage; // 👈 Exporta el componente con su nombre correspondiente