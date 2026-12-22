import React, { useEffect, useState } from 'react'
import CreateNote from '../components/UI/CreateNote'
import Button from '../components/UI/Button';
import NoteCard from '../components/UI/NoteCard';
import Searching from '../components/layouts/Searching';

const Notes = () => {

  const [isCreated, setIsCreated] = useState(false)
  const [isSearching, setIsSearching] = useState("")
  const [editingNote, setEditingNote] = useState(null)
  const [notes, setNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('notes')) || []
    } catch {
      return []
    }
  })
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
// let searchingData="";

// if (!isSearching)  return
// console.log("from notes:",isSearching);
// setIsSearching(isSearching);
//   searchingData = notes.filter((note) =>note.title?.toLowerCase().includes(isSearching.toLowerCase()));
// console.log(searchingData);

const query = isSearching.trim().toLowerCase();

const searchingData = query
    ? notes.filter((note) =>
        note.title?.toLowerCase().includes(query) ||
        note.body?.toLowerCase().includes(query)
      )
    : [];

  return (
   <div className="flex flex-col w-full min-h-screen bg-neutral">
  <div
    className={`w-full  px-3 py-3 sm:px-4 sm:py-4 md:px-6 mt-6 flex flex-col lg:flex-row gap-3 lg:gap-4 items-stretch ${
      isCreated ? "lg:items-start" : "lg:items-center"
    }`}
  >
  
    <div className="w-full min-w-0 lg:flex-1">
      {isCreated ? (
        <CreateNote note={editingNote} onSave={handleSave} onClose={handleClose} />
      ) : (
        <div
          onClick={() => setIsCreated(true)}
          className=" max-w-xl mx-auto  flex w-full items-center justify-between h-12 pl-4 pr-2 bg-white rounded-lg cursor-text shadow-[0_1px_2px_rgba(60,64,67,0.3),0_2px_6px_2px_rgba(60,64,67,0.15)] hover:shadow-[0_1px_3px_rgba(60,64,67,0.3),0_4px_8px_3px_rgba(60,64,67,0.15)] transition-shadow"
        >
          <h3 className="flex-1 min-w-0 text-sm text-gray-600 truncate bg-transparent border-none outline-none sm:text-base">
            Take a note...
          </h3>

          <Button type="button" className="ml-3 shrink-0">
            Create
          </Button>
        </div>
      )}
    </div>

    <div className="flex flex-col items-stretch w-full gap-2 sm:flex-row sm:items-center sm:gap-3 lg:w-auto lg:shrink-0">
      <Button
        onClick={() => deleteAll()}
        className="w-full sm:w-auto shrink-0 whitespace-nowrap"
      >
        Delete All
      </Button>
      <div className="w-full min-w-0 sm:flex-1 lg:w-64">
        <Searching setSearching={setIsSearching} />
      </div>
    </div>
  </div>

  <div className="flex-1 w-full p-3 sm:p-4 md:p-6">
    {/* {isSearching &&
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 sm:gap-4">
            <span>Search results</span>
      {
      searchingData?.length > 0 ? (
        searchingData.map((note) => (
          <NoteCard key={note.id} note={note} onEdit={startEdit} onDelete={deleteNote} />
        ))
      ) : (
        <p className="py-8 text-center text-gray-500 col-span-full">
          No notes found
        </p>
      )}
    </div>
    } */}
   {isSearching.trim() !== "" && (
    <div>
        <p className="mb-3 text-sm font-medium text-gray-500">
            Search results
        </p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {searchingData.length > 0 ? (
                searchingData.map((note) => (
                    <NoteCard
                        key={note.id}
                        note={note}
                        onEdit={startEdit}
                        onDelete={deleteNote}
                    />
                ))
            ) : (
                <p>No data found</p>
            )}
        </div>
    </div>
)}
<div className="mt-6">
  <h2 className="px-2 mb-3 text-sm font-medium text-gray-500">Notes</h2>
  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 sm:gap-4">
    {notes?.length > 0 ? (
      notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onEdit={startEdit}
          onDelete={deleteNote}
        />
      ))
    ) : (
      <p className="py-8 text-center text-gray-500 col-span-full">
        No notes found
      </p>
    )}
  </div>
</div>

  </div>
</div>

  )
}

export default Notes

//  <div className='w-full min-h-screen bg-neutral'>
      
//       <div className="flex flex-col items-end w-full gap-2 px-3 mx-auto mt-6 h-fit bg-amber-800 sm:flex-row md:gap-6 sm:items-center ">
//         {isCreated ? <>
//           <CreateNote note={editingNote} onSave={handleSave} onClose={handleClose} />
//         </> :
//           <div onClick={() => setIsCreated(true)} className="flex w-full items-center justify-between h-12 pl-4 pr-2 bg-white rounded-lg shadow-[0_1px_2px_rgba(60,64,67,0.3),0_2px_6px_2px_rgba(60,64,67,0.15)] hover:shadow-[0_1px_3px_rgba(60,64,67,0.3),0_4px_8px_3px_rgba(60,64,67,0.15)] transition-shadow">
//             <h3 className="flex-1 min-w-0 text-sm text-gray-600 bg-transparent border-none outline-none sm:text-base">
//               Take a note...
//             </h3>

//             <Button type="button" className="ml-3">
//               Create
//             </Button>
//           </div>
//         }
//         <Button onClick={()=>deleteAll()}>Delete All</Button>
//         <Searching/>
//       </div>
//       <div className="w-full min-h-full p-3 mt-3 sm:p-4 md:p-6">
//         <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-4">
//           {notes?.length > 0 ? (
//             notes.map((note) => (
//               <NoteCard key={note.id} note={note} onEdit={startEdit} onDelete={deleteNote} />
//             ))
//           ) : (
//             <p className="text-gray-500 col-span-full">No notes found</p>
//           )}
//         </div>
//       </div>

//     </div>
