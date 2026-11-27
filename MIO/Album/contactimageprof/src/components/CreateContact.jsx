import { useContext, useState } from "react";
import { ContactContext } from "../context/contact.context"; // 👈 Importa el contexto global de donde sacaremos la función para guardar
import "./CreateContact.css";

function CreateContact() { // 👈 Define el componente (renombrar según lo que se cree en el examen)
    const { addContact } = useContext(ContactContext); // 👈 Extrae del contexto la función que añade el nuevo elemento al estado global

    const [noteTitle, setNoteTitle] = useState(""); // 👈 Crea el estado local para guardar lo que el usuario escribe en el input

    const handleSubmit = (e) => {
        e.preventDefault(); // Evita que la página se recargue al enviar el formulario
        if (!noteTitle) return; // Si el input está vacío, detiene la ejecución y no crea nada

        const newContact = {
            id: Date.now(), // Genera un ID único usando los milisegundos actuales
            title: noteTitle, // 👈 Asigna el texto del input a la propiedad principal que espere la API/objeto
            marked: false // 👈 Define el estado inicial de las propiedades extra del objeto (ej: completed, active)
        };

        addContact(newContact); // 👈 Envía el objeto recién creado a la función del contexto
        setNoteTitle("");       // 👈 Vacía el input reseteando el estado local
    };

    return (
        <form className="note-form" onSubmit={handleSubmit}>
            {/* 👈 Campo de texto controlado: actualiza el estado con cada letra y muestra el placeholder indicado */}
            <input type="text" className="note-title" placeholder="Nuevo Contacto"
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
            />
            <button className="create-btn">+</button>
        </form>
    );
}

export default CreateContact; // 👈 Exporta el componente con su nombre correspondiente