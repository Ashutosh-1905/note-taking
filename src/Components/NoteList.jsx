import React, { useContext } from "react";
import { NotesContext } from "../Context/NotesContext";

const NoteList = () => {
  const { notes, setActiveNoteId, deleteNote } = useContext(NotesContext);

  return (
    <div className="max-w-md mx-auto mt-6 space-y-4">
      {notes.length === 0 && (
        <p className="text-center text-gray-500">No notes available.</p>
      )}
      {notes.map((note) => (
        <div
          key={note.id}
          className="bg-white p-4 rounded shadow hover:shadow-md transition"
        >
          <h3
            className="text-lg font-semibold"
            onClick={() => setActiveNoteId(note.id)}
          >
            {note.title}
          </h3>
          <p
            className="text-sm text-gray-700"
            onClick={() => setActiveNoteId(note.id)}
          >
            {note.description}
          </p>
          <button
            className="mt-2 text-red-500 hover:text-red-700"
            onClick={() => deleteNote(note.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default NoteList;
