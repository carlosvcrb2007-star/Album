import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import './AlbumPage.css'; // 👈 Importa la hoja de estilos específica de esta página

function AlbumPage() { // 👈 Define el componente de la página (renombrar según la sección del examen)
    const { albums, loading, error } = useData(); // 👈 Extrae del contexto global la lista principal a mostrar
    const [openAlbums, setOpenAlbums] = useState([]); // Guarda los IDs de las tarjetas desplegadas (acordeón)
    const [photos, setPhotos] = useState([]); // 👈 Crea el estado local para guardar los sub-elementos internos de cada tarjeta

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/photos?_limit=50') // 👈 Consulta a la API la lista de sub-elementos relacionados
            .then(res => res.json())
            .then(data => setPhotos(data)) // 👈 Guarda los sub-elementos recibidos en su estado local
            .catch(err => console.error(err));
    }, []);

    // Lógica fija para abrir y cerrar cada tarjeta tipo acordeón
    const toggleAlbum = (albumId) => {
        if (openAlbums.includes(albumId)) {
            setOpenAlbums(openAlbums.filter(id => id !== albumId));
        } else {
            setOpenAlbums([...openAlbums, albumId]);
        }
    };

    if (loading) return <div className="loading">Carregant àlbums...</div>;
    if (error) return <div className="error">Error: {error}</div>;

    return (
        <div className="page-container">
            <h2>Llista d'Àlbums Públics</h2> {/* 👈 Título principal visible en la parte superior de la página */}
            
            <div className="album-list">
                {albums.slice(0, 10).map((album) => {             // 👈 Recorre la lista principal (ajustar nombre del array y quitar .slice si se muestran todos)
                    const isOpen = openAlbums.includes(album.id); // 👈 Comprueba si esta tarjeta está desplegada usando su ID
                    const albumPhotos = photos.filter(p => p.albumId === album.id);    // 👈 Filtra los sub-elementos comparando su clave foránea con el ID del elemento padre

                    return (
                        <div key={album.id} className="album-card">
                            <div className="album-header">
                                {/* 👈 Muestra la propiedad principal del elemento padre */}
                                <h3>{album.title}</h3>
                                <button onClick={() => toggleAlbum(album.id)}>
                                    
                                    {/* 👈 Cambia el texto del botón según si el desplegable está abierto o cerrado */}
                                    {isOpen ? 'Ocultar fotos' : 'Mostrar fotos'}
                                </button>
                            </div>

                            {isOpen && (
                                <div className="photo-grid">
                                    {albumPhotos.length > 0 ? (
                                        albumPhotos.map((photo) => (
                                            <div key={photo.id} className="photo-item">
                                            <img src={photo.thumbnailUrl}/>{/* 👈 Muestra la imagen del sub-elemento (cambiar propiedad o borrar etiqueta si no hay fotos) */}
                                            <p>{photo.title}</p>{/* 👈 Muestra la propiedad de texto del sub-elemento */}
                                            </div>
                                        ))
                                    ) : (
                                    <p>Carregant imatges...</p>
                                    )}
                                </div>
                            )}
                        </div>
                    );
                })}
        </div></div>
    );
}

export default AlbumPage; // 👈 Exporta el componente con su nombre correspondiente