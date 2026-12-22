
import logo from '../../assets/logo.svg'
import menu from '../../assets/menu.png'

const Navbar = ({ onMenuClick }) => {
  
  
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
       
      </div>
    </nav>
  )
}

export default Navbar
