import React from 'react'
import bulb from '../../assets/bulb.png'
import notification from '../../assets/notification.png'
import bin from "../../assets/bin.png"
import { Link } from 'react-router-dom'

const Sidebar = () => {
  const sidebarBtn = [{ "img": bulb, "text": "Notes" },
  { "img": notification, "text": "Reminders" },
  { "img": bin, "text": "Bin" }
  ]
  return (

    <aside className='w-60  min-h-screen  '>
      <nav className='flex flex-col gap-1 pt-2' aria-label='Sidebar'>
        {sidebarBtn.map(({ img, text }) => (
          <Link
            key={text}
            to={`/${text.toLowerCase()}`}
            className='flex h-12 items-center  gap-4 rounded-r-full px-4 hover:bg-neutral active:bg-primary/70'
          >
            <img className='h-6 w-6 shrink-0 object-contain' src={img} alt='' />
            <span className=' text-xl font-medium text-black/70 '>{text}</span>
          </Link>
        ))}
      </nav>
      { }
    </aside>
  )
}

export default Sidebar
