import React from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <h1 className="text-3xl text-center font-bold mb-6">
      Note Taking App
      </h1>
      <NoteForm />
      <NoteList />
    </div>
  );
};

export default App;
