
import React, { useEffect, useState } from 'react'
import CreateNote from '../components/UI/CreateNote'
import Button from '../components/UI/Button';
import NoteCard from '../components/UI/NoteCard';

const RemindMe = () => {
  const [isCreated, setIsCreated] = useState(false)
  const [editingNote, setEditingNote] = useState(null)
  const [notes, setNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('notes')) || []
    } catch {
      return []
    }
  })
  const remindNotes = notes.filter(note => note.isRemindMe === true)
  const [BinNotes, setBinNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("BinNotes")) || []
    }
    catch { return [] }
  })
  // for notes
  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))

  }, [notes])

  // for bin notes
  useEffect(() => {
    localStorage.setItem("BinNotes", JSON.stringify(BinNotes))
  }, [BinNotes])

  const addNote = (note) => {
    setNotes((prev) => [note, ...prev])
  }
  const startEdit = (note) => {
    setEditingNote(note)
    setIsCreated(true)
  }
  const editNote = (id, updatedNote) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...updatedNote } : n))
    )
  }
  const deleteNote = (id) => {
    setBinNotes((prev) =>
      [...prev, ...notes.filter((n) => n.id === id).map((note) => ({ ...note, deletedAt: Date.now() }))]
    )
    setNotes((prev) =>
      prev.filter((n) => n.id !== id)
    )

  }
  const handleSave = (data) => {
    if (editingNote) {
      editNote(editingNote.id, data)
    } else {
      addNote({ id: Date.now(), ...data })
    }
  }

  const handleClose = () => {
    setEditingNote(null)
    setIsCreated(false)
  }
  const deleteAll=()=>{
    setBinNotes((prev) =>
      [...prev, ...notes]
    )
    setNotes([])
  }


  return (
    <div className='w-full min-h-screen bg-neutral'>
      <div className="w-full flex flex-row gap-2 md:gap-6 items-center max-w-xl mx-auto mt-6 px-3  ">
        {isCreated ? <>
          <CreateNote note={editingNote} onSave={handleSave} onClose={handleClose} />
        </> :
          <div onClick={() => setIsCreated(true)} className="flex w-full items-center justify-between h-12 pl-4 pr-2 bg-white rounded-lg shadow-[0_1px_2px_rgba(60,64,67,0.3),0_2px_6px_2px_rgba(60,64,67,0.15)] hover:shadow-[0_1px_3px_rgba(60,64,67,0.3),0_4px_8px_3px_rgba(60,64,67,0.15)] transition-shadow">
            <h3 className="flex-1 min-w-0 bg-transparent border-none outline-none text-gray-600 text-sm sm:text-base">
              Take a note...
            </h3>

            <Button type="button" className="ml-3">
              Create
            </Button>
          </div>
        }
        <Button onClick={()=>deleteAll()}>Delete All</Button>
      
      </div>
      <div className="w-full min-h-full  p-3 mt-3 sm:p-4 md:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
          {remindNotes?.length > 0 ? (
            remindNotes.map((note) => (
              <NoteCard key={note.id} note={note} onEdit={startEdit} onDelete={deleteNote} />
            ))
          ) : (
            <p className="col-span-full  text-gray-500">No notes found</p>
          )}
        </div>
      </div>

    </div>


  )
}

export default RemindMe

