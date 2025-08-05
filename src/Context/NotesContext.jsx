{/*import { createContext, useState } from "react";

export const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
  const [toggle, setToggle] = useState(false);
  const [notes, setNotes] = useState([]);
  const [activeNoteId, setActiveNoteId] = useState(null);

  const addNote = (newNote) => {
    setNotes([...notes, { id: Date.now(), ...newNote }]);
  };

  const deleteNode = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

    const updateNote = (updateNote) => {
      setNotes(notes.map((note)=>(note.id === updateNote.id ? updateNote : note)))
  };

  return (
    <NotesContext.Provider
      value={{
        toggle,
        setToggle,
        notes,
        setNotes,
        activeNoteId,
        setActiveNoteId,
        addNote,
        deleteNode,
        updateNote,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
};*/}


import { createContext, useEffect, useState } from "react";

export const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
  const [toggle, setToggle] = useState(false);
  const [notes, setNotes] = useState([]);
  const [activeNoteId, setActiveNoteId] = useState(null);

  // Load notes from localStorage on mount
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    setNotes(savedNotes);
  }, []);

  // Save notes to localStorage when notes change
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (newNote) => {
    setNotes([...notes, { id: Date.now(), ...newNote }]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const updateNote = (updatedNote) => {
    setNotes(
      notes.map((note) => (note.id === updatedNote.id ? updatedNote : note))
    );
  };

  return (
    <NotesContext.Provider
      value={{
        toggle,
        setToggle,
        notes,
        setNotes,
        activeNoteId,
        setActiveNoteId,
        addNote,
        deleteNote,
        updateNote,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
};

