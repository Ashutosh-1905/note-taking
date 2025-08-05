{/*import React, { useContext } from 'react'
import { useForm } from "react-hook-form";
import { NotesContext } from '../Context/NotesContext';

const NoteForm = () => {
      const { setToggle, notes, setNotes } = useContext(NotesContext);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const formHandleSubmit = (note) => {
     
        let storedData = [...notes, note];
        setNotes(storedData);

        localStorage.setItem("notes", JSON.stringify(storedData));
        reset();
    }

    return (
        <form
            onSubmit={handleSubmit(formHandleSubmit)}
            className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md space-y-4"
        >
            <div>
                <input
                    {...register("title", { required: true })}
                    type="text"
                    placeholder="Title"
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                {errors.title && (
                    <p className="text-red-500 text-sm mt-1">Title is required.</p>
                )}
            </div>
            <div>
                <input
                    {...register("description", { required: true })}
                    type="text"
                    placeholder="Description"
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                {errors.description && (
                    <p className="text-red-500 text-sm mt-1">Description is required.</p>
                )}
            </div>
            <input
                type="submit"
                value="Add Note"
                className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 cursor-pointer transition"
            />
        </form>
    );
}

export default NoteForm*/}

import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { NotesContext } from "../Context/NotesContext";

const NoteForm = () => {
  const { addNote } = useContext(NotesContext);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const formHandleSubmit = (note) => {
    addNote(note);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(formHandleSubmit)}
      className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md space-y-4"
    >
      <div>
        <input
          {...register("title", { required: true })}
          type="text"
          placeholder="Title"
          className="w-full px-3 py-2 border rounded"
        />
        {errors.title && (
          <p className="text-red-500 text-sm">Title is required.</p>
        )}
      </div>
      <div>
        <input
          {...register("description", { required: true })}
          type="text"
          placeholder="Description"
          className="w-full px-3 py-2 border rounded"
        />
        {errors.description && (
          <p className="text-red-500 text-sm">Description is required.</p>
        )}
      </div>
      <input
        type="submit"
        value="Add Note"
        className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 cursor-pointer"
      />
    </form>
  );
};

export default NoteForm;
