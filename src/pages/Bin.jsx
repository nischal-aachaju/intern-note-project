import React, { useEffect, useState } from 'react'
import NoteCard from '../components/UI/NoteCard'
import Button from '../components/UI/Button'

const Bin = () => {
  const [binNotes, setBinNotes] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('BinNotes') || '[]')
      return Array.isArray(stored) ? stored : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('BinNotes', JSON.stringify(binNotes))
  }, [binNotes])

  const restoreNote = (id) => {
    const noteToRestore = binNotes.find((note) => note.id === id)
    if (!noteToRestore) return

    const currentNotes = JSON.parse(localStorage.getItem('notes') || '[]')
    localStorage.setItem('notes', JSON.stringify([...currentNotes, { ...noteToRestore, deletedAt: undefined }]))
    setBinNotes((current) => current.filter((note) => note.id !== id))
  }
  const restoreAll = () => {
    if (binNotes.length === 0) return;
    const currentNotes = JSON.parse(localStorage.getItem('notes') || '[]')
    const restored = binNotes.map(({ deletedAt, ...note }) => note)
    localStorage.setItem('notes', JSON.stringify([...currentNotes, ...restored]))
    setBinNotes([])
  }
  const deleteAll=()=>{
    if(binNotes.length===0) return;
    setBinNotes([])
  }

  const permanentlyDelete = (id) => {
    setBinNotes((current) => current.filter((note) => note.id !== id))
  }

  return (
    <main className="w-full min-h-screen bg-neutral p-3 sm:p-4 md:p-6">
      <div className='flex w-full justify-between'>
        <h1 className="mb-4 text-xl font-semibold text-gray-800">Bin</h1>
        <div className='flex flex-row gap-2'>
          <Button onClick={() => { restoreAll() }}>Restore All</Button>
          <Button variant='outline' className='bg-red-400 hover:bg-red-600' onClick={() => { deleteAll() }}>Delete All</Button>
        </div>

      </div>
      {binNotes.length === 0 ? (
        <p className="text-gray-500">No notes in the bin.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
          {binNotes.map((note) => (
            <div key={note.id}>
              <NoteCard note={note} />
              <div className="flex gap-3 px-2 py-2 text-sm">
                <button type="button" onClick={() => restoreNote(note.id)} className="text-blue-700 hover:underline">Restore</button>
                <button type="button" onClick={() => permanentlyDelete(note.id)} className="text-red-600 hover:underline">Delete forever</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}

export default Bin
