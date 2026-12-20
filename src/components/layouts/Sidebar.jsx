  import React from 'react'
  import bulb from '../../assets/bulb.png'
  import notification from '../../assets/notification.png'
  import bin from "../../assets/bin.png"
  import { NavLink } from 'react-router-dom'

  const Sidebar = () => {
    const sidebarBtn = [{ "img": bulb, "text": "Notes" },
    { "img": notification, "text": "Reminders" },
    { "img": bin, "text": "Bin" }
    ]
    return (

      <aside className='w-76  min-h-screen  '>
        <nav className='flex flex-col gap-1 pt-2 ' aria-label='Sidebar'>
          {sidebarBtn.map(({ img, text }) => (
            <NavLink
              key={text}
              to={`/${text.toLowerCase()}`}
              className={({ isActive }) =>
                `flex h-12 items-center w-60 gap-4 rounded-r-full px-4 transition-colors ${
                  isActive ? 'bg-primary/50' : 'hover:bg-neutral'
                }`
              }
            >
              <img className='h-6 w-6 shrink-0 object-contain' src={img} alt='' />
              <span className=' text-xl font-medium text-black/70 '>{text}</span>
            </NavLink>
          ))}
        </nav>
        { }
      </aside>
    )
  }

  export default Sidebar

