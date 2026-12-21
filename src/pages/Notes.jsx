import React, { useEffect, useState } from 'react'
import CreateNote from '../components/UI/CreateNote'
import Button from '../components/UI/Button';
import NoteCard from '../components/UI/NoteCard';

const Notes = () => {
  const [isCreated, setIsCreated] = useState(false)
  const [editingNote, setEditingNote] = useState(null)
  const [notes, setNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('notes')) || []
    } catch {
      return []
    }
  })


  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
    console.log(notes);
    
  }, [notes])


  const addNote = (note) => {
    setNotes((prev) => [note, ...prev])
  }
  const startEdit = (note) => {
    setEditingNote(note)
    setIsCreated(true)   // opens the form
  }
  const editNote = (id, updatedNote) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...updatedNote } : n))
    )
  }
  const deleteNote = (id) => {
    console.log(id);
    
    setNotes((prev) => {
      prev.filter((n) => n.id !== id)
    })
  }
  const handleSave = (data) => {
    if (editingNote) {
      editNote(editingNote.id, data)   // update existing
    } else {
      addNote({ id: Date.now(), ...data })   // create new
    }
  }

  const handleClose = () => {
    setEditingNote(null)
    setIsCreated(false)
  }


  return (
    <div className='w-full min-h-screen bg-neutral'>
      <div className="w-full max-w-xl mx-auto mt-6 px-3  ">
        {isCreated ? <>
          <CreateNote note={editingNote} onSave={handleSave} onClose={handleClose} />
        </> :
          <div onClick={() => setIsCreated(true)} className="flex items-center justify-between h-12 pl-4 pr-2 bg-white rounded-lg shadow-[0_1px_2px_rgba(60,64,67,0.3),0_2px_6px_2px_rgba(60,64,67,0.15)] hover:shadow-[0_1px_3px_rgba(60,64,67,0.3),0_4px_8px_3px_rgba(60,64,67,0.15)] transition-shadow">
            <h3 className="flex-1 min-w-0 bg-transparent border-none outline-none text-gray-600 text-sm sm:text-base">
              Take a note...
            </h3>

            <Button type="button" className="ml-3">
              Create
            </Button>
          </div>
        }
      </div>
      <div className="w-full min-h-full  p-3 mt-3 sm:p-4 md:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
          {
          // console.log("error:",notes)
          
          notes.map((note) => (
            <NoteCard key={note.id} note={note} onEdit={startEdit} onDelete={deleteNote} />
          ))
          }
        </div>
      </div>

    </div>


  )
}

export default Notes

