// import React from 'react'

// const NoteCard = ({ note, onDelete }) => {
//   return (
//     <div className='w-60 h-60 bg-amber-100'>
//       <h3 className="font-medium text-gray-800">{note.title}</h3>
//       <p className="text-sm text-gray-700 whitespace-pre-wrap">{note.body}</p>
//       <button onClick={() => onDelete(note.id)} className="text-xs text-red-500 mt-2">
//         Delete
//       </button>
//     </div>
//   )
// }

// export default NoteCard

import { useState } from 'react'
import { MoreVertical, Pencil, Trash2 } from 'lucide-react'
import notification from '../../assets/notification.png'

function NoteCard({ note, onEdit, onDelete }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative w-full min-h-40 p-4 bg-amber-100 rounded-lg border border-amber-200 shadow-md">
      {note.isRemindMe &&
        <span className='absolute top-3'>
          <img className="h-5 w-5" src={notification} alt="" />
        </span>}


      <div className="absolute top-2 right-2">

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="p-1 rounded-full text-gray-600 hover:bg-amber-200 transition-colors"
          title="More"
        >
          <MoreVertical size={18} />
        </button>


        {open && (
          <>

            <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />

            <div className="absolute right-0 mt-1 w-28 bg-white border border-gray-200 rounded-md shadow-lg z-20 overflow-hidden">
              <button
                type="button"
                onClick={() => { setOpen(false); onEdit(note) }}
                className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                <Pencil size={14} /> Edit
              </button>
              <button
                type="button"
                onClick={() => { setOpen(false); onDelete(note.id) }}
                className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </>
        )}
      </div>

      <h3 className="px-6 text-center text-base font-medium text-gray-900 wrap-break-word">
        {note.title}
      </h3>

      <p className="mt-2 text-sm text-gray-700 whitespace-pre-wrap wrap-break-word">
        {note.body}
      </p>
    </div>
  )
}

export default NoteCard