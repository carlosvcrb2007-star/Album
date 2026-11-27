import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import './PostPage.css'; // 👈 Importa la hoja de estilos específica de esta página

function PostPage() { // 👈 Define el componente de la página (renombrar según la sección del examen)
    const { posts, loading, error } = useData(); // 👈 Extrae del contexto global la lista principal a mostrar
    const { user } = useAuth(); // Obtiene el usuario logueado para controlar el acceso a los sub-elementos
    const [openPosts, setOpenPosts] = useState([]); // Guarda los IDs de las tarjetas desplegadas (acordeón)
    const [comments, setComments] = useState([]); // 👈 Crea el estado local para guardar los sub-elementos privados de cada tarjeta

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/comments?_limit=50') // 👈 Consulta a la API la lista de sub-elementos relacionados
            .then(res => res.json())
            .then(data => setComments(data)) // 👈 Guarda los sub-elementos recibidos en su estado local
            .catch(err => console.error(err));
    }, []);

    // Lógica fija para abrir y cerrar el desplegable de cada tarjeta
    const toggleComments = (postId) => {
        if (openPosts.includes(postId)) {
            setOpenPosts(openPosts.filter(id => id !== postId));
        } else {
            setOpenPosts([...openPosts, postId]);
        }
    };

    if (loading) return <div className="loading">Carregant posts...</div>;
    if (error) return <div className="error">Error: {error}</div>;

    return (
        <div className="page-container">
            <h2>Publicacions (Posts)</h2>{/* 👈 Título principal */}
            <div className="post-list">
                {posts.slice(0, 10).map((post) => { // 👈 Recorre la lista principal (ajustar nombre del array y quitar .slice si se muestran todos)
                    const isOpen = openPosts.includes(post.id); // 👈 Comprueba si esta tarjeta está desplegada usando su ID
                    const postComments = comments.filter(c => c.postId === post.id); // 👈 Filtra los sub-elementos comparando su clave foránea con el ID del elemento padre

                    return (
                    <div key={post.id} className="post-card">
                    <h3>{post.title}</h3>{/* 👈 Muestra la propiedad principal del elemento padre */}
                    <p>{post.body}</p>{/* 👈 Muestra la propiedad descriptiva o secundaria del elemento padre */}


                    {/* Control de acceso: muestra el botón si hay usuario logueado o el aviso si es invitado */}
                    {user ? ( //SI el uario ESTA LOGEADO
                    <button onClick={() => toggleComments(post.id)}>
                    {isOpen ? 'Ocultar comentaris' : 'Veure comentaris'}{/* 👈 Cambia el texto del botón según si el desplegable está abierto o cerrado */}
                    </button>
                    ) : ( //si NO esta logeado
                    <small className="guest-notice">Inicia sessió per veure els comentaris d'aquesta publicació.</small>
                    )}

                            {/* Desplegable: solo se renderiza si la tarjeta está abierta Y el usuario está autenticado */}
                    {isOpen && user && (
                        <div className="comments-section">

                        {/* 👈 Subtítulo de la sección desplegable */}
                        <h4>Comentaris:</h4>
                        {postComments.map((comment) => (

                        <div key={comment.id} className="comment-item">{/* 👈 Muestra el autor o identificador del sub-elemento */}   
                        <strong>{comment.email}:</strong>{/* 👈 Muestra el contenido o texto del sub-elemento */}
                        <p>{comment.body}</p>
                        </div>
                        ))}
                        </div>
                    )}
                    </div>
                    );
                })}
            </div>
        </div>
    );
}

export default PostPage; // 👈 Exporta el componente con su nombre correspondiente