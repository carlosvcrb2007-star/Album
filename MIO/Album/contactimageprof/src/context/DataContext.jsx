import React, { createContext, useState, useEffect, useContext } from 'react';
import { useAuth } from './AuthContext';

const DataContext = createContext();

export function DataProvider({ children }) {
  const { user } = useAuth(); // Extrae el usuario logueado para poder filtrar después sus datos personales

  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]); // 👈 Crea el estado para guardar los datos de la primera sección de la API
  const [albums, setAlbums] = useState([]); // 👈 Crea el estado para guardar los datos de la segunda sección de la API
  const [todos, setTodos] = useState([]); // 👈 Crea el estado para guardar los datos de la tercera sección de la API
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Carga automática de datos generales en paralelo al arrancar la app
  useEffect(() => {
    const fetchGlobalData = async () => {
      try {
        setLoading(true);
        const [usersRes, postsRes, albumsRes, todosRes] = await Promise.all([ // 👈 Guarda las respuestas de cada endpoint consultado en paralelo
          fetch('https://jsonplaceholder.typicode.com/users'), // 👈 Pide a la API la lista general de usuarios
          fetch('https://jsonplaceholder.typicode.com/posts'), // 👈 Pide a la API los datos de la primera sección
          fetch('https://jsonplaceholder.typicode.com/albums'), // 👈 Pide a la API los datos de la segunda sección
          fetch('https://jsonplaceholder.typicode.com/todos') // 👈 Pide a la API los datos de la tercera sección
        ]);

        if (!usersRes.ok || !postsRes.ok || !albumsRes.ok || !todosRes.ok) { // 👈 Verifica que ninguna de las peticiones haya devuelto un error
          throw new Error('Error al carregar les dades de la API');
        }

        setUsers(await usersRes.json());
        setPosts(await postsRes.json()); // 👈 Convierte a JSON y guarda los datos de la primera sección en su estado
        setAlbums(await albumsRes.json()); // 👈 Convierte a JSON y guarda los datos de la segunda sección en su estado
        setTodos(await todosRes.json()); // 👈 Convierte a JSON y guarda los datos de la tercera sección en su estado
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchGlobalData();
  }, []);

  // Filtra los elementos generales quedándose solo con los que pertenecen al ID del usuario logueado
  const userPosts = user ? posts.filter(p => p.userId === user.id) : []; // 👈 Filtra la primera sección comparando su clave foránea con el ID del usuario
  const userAlbums = user ? albums.filter(a => a.userId === user.id) : []; // 👈 Filtra la segunda sección comparando su clave foránea con el ID del usuario
  const userTodos = user ? todos.filter(t => t.userId === user.id) : []; // 👈 Filtra la tercera sección comparando su clave foránea con el ID del usuario

  return (
    <DataContext.Provider value={{ 
      users, 
      posts, // 👈 Comparte los datos generales de la primera sección a toda la app
      albums, // 👈 Comparte los datos generales de la segunda sección a toda la app
      todos, // 👈 Comparte los datos generales de la tercera sección a toda la app
      userPosts, // 👈 Comparte los datos filtrados del usuario de la primera sección
      userAlbums, // 👈 Comparte los datos filtrados del usuario de la segunda sección
      userTodos, // 👈 Comparte los datos filtrados del usuario de la tercera sección
      loading, 
      error 
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  return useContext(DataContext);
}