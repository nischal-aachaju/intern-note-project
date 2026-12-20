import React, { useState } from 'react'
import CreateNote from '../components/UI/CreateNote'
import Button from '../components/UI/Button';

const Notes = () => {
  const [isCreated, setIsCreated] = useState(false)
  function onClose() {
    setIsCreated(false);
  }
  return (
    <div className='w-full min-h-screen bg-neutral'>
      <div className="w-full max-w-xl mx-auto mt-6 px-3 ">
        {isCreated ? <>
          <CreateNote onClose={onClose} />
        </> :
          <div onClick={() => setIsCreated(true)} className="flex items-center justify-between h-12 pl-4 pr-2 bg-white rounded-lg shadow-[0_1px_2px_rgba(60,64,67,0.3),0_2px_6px_2px_rgba(60,64,67,0.15)] hover:shadow-[0_1px_3px_rgba(60,64,67,0.3),0_4px_8px_3px_rgba(60,64,67,0.15)] transition-shadow">
            <input
              type="text" value=""
              placeholder="Take a note..."
              className="flex-1 min-w-0 bg-transparent border-none outline-none text-gray-700 placeholder:text-gray-600 text-sm sm:text-base"
            />

            <Button type="button" className="ml-3">
              Create
            </Button>
          </div>
        }
      </div>
    </div>


  )
}

export default Notes

