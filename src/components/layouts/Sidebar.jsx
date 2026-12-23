  import React from 'react'
  import bulb from '../../assets/bulb.png'
  import notification from '../../assets/notification.png'
  import bin from "../../assets/bin.png"
  import { NavLink } from 'react-router-dom'

  const Sidebar = ({ collapsed }) => {
    const sidebarBtn = [{ "img": bulb, "text": "Notes","path":"/" },
    { "img": notification, "text": "RemindeMe","path":"/remindeme"  },
    { "img": bin, "text": "Bin" ,"path":"/bin" }
    ]
    return (

      <aside className={`${collapsed ? 'w-16' : 'w-64'} min-h-screen shrink-0 transition-[width] duration-200`}>
        <nav className='flex flex-col gap-1 pt-2' aria-label='Sidebar'>
          {sidebarBtn.map(({ img, text,path }) => (
            <NavLink
              key={text}
              // to={`/${text.toLowerCase()}`}
              to={path}
              className={({ isActive }) =>
                `flex h-12 items-center ${collapsed ? 'w-14 justify-center px-0' : 'w-60 gap-4 px-4'} rounded-r-full transition-colors ${
                  isActive ? 'bg-primary/50' : 'hover:bg-neutral'
                }`
              }
            >
              <img className='h-6 w-6 shrink-0 object-contain' src={img} alt='' />
              {!collapsed && <span className='text-xl font-medium text-black/70'>{text}</span>}
            </NavLink>
          ))}
        </nav>
        { }
      </aside>
    )
  }

  export default Sidebar

