import React, { useEffect, useState } from 'react'
import logo from '../../assets/logo.svg'
import menu from '../../assets/menu.png'
import searchIcon from '../../assets/search.png'
import { useDebounce } from '../../hooks/useDebounce'
const Navbar = ({ onMenuClick }) => {
  const [search, setSearch] = useState("")
  const debounceSearch=useDebounce(search,500);
  
  useEffect(() => {
    if(!debounceSearch)return
     console.log("searcing: ",debounceSearch);
 
  }, [debounceSearch])
  
  return (

    <nav className="h-16 z-100 relative bg-white border-b-2 border-gray-800/20 shadow-sm flex items-center justify-between gap-3 px-3 sm:px-6">
      <div className="flex items-center gap-3 sm:gap-6 shrink-0">
        <img
          src={menu}
          alt="Menu"
          role="button"
          tabIndex={0}
          onClick={onMenuClick}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') onMenuClick()
          }}
          className="h-6 w-6 cursor-pointer"
        />
        <div className="flex items-center gap-1">
          <img src={logo} alt="Logo" className="h-7 sm:h-8" />
          <h1 className=" sm:block font-bold text-xl md:text-2xl font-mono">
            Notes
          </h1>
        </div>
      </div>

      <div className="flex-1 flex justify-end min-w-0 ">
        <div className="flex items-center gap-2 w-full max-w-md h-10 px-4 border-2 border-black/20 rounded-lg bg-gray-100 focus-within:border-black/40">
          <img className="h-5 w-5 shrink-0" src={searchIcon} alt="" />
          <input
            type="text"
            value={search}
            onChange={(e)=>{setSearch(e.target.value)}}
            placeholder="Search"
            className="w-full min-w-0 h-7 bg-transparent border-none outline-none appearance-none text-black/80 placeholder:text-black/40 pb-0.5"
          />
        </div>
      </div>
    </nav>
  )
}

export default Navbar
