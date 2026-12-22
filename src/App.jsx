import React, { useState } from 'react'
import Navbar from './components/layouts/Navbar'
import Sidebar from './components/layouts/Sidebar'
import { Navigate, Route, Routes } from 'react-router-dom'
import Notes from './pages/Notes'
import Bin from './pages/Bin'
import RemindMe from './pages/RemindMe'

const App = () => {
  
    const [collapsed, setCollapsed] = useState(() => window.innerWidth < 768)
  return (
    <div>
      <Navbar onMenuClick={() => setCollapsed((current) => !current)} />
    <div className='flex'>
      <Sidebar collapsed={collapsed} />
      
        <Routes>
          <Route path='/' element={<Navigate to='/notes' replace />} />
          <Route path='/notes' element={<Notes />} />
          <Route path='/remindeme' element={<RemindMe />} />
          <Route path='/bin' element={<Bin />} />
        </Routes>
      
    </div>
    </div>
  )
}

export default App
