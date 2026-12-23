import React, { useState } from 'react'
import Navbar from './components/layouts/Navbar'
import Sidebar from './components/layouts/Sidebar'
import { Navigate, Route, Routes } from 'react-router-dom'
import Notes from './pages/Notes'
import Bin from './pages/Bin'
import RemindMe from './pages/RemindMe'
import NotFound from './pages/NotFound'

const App = () => {
  
    const [collapsed, setCollapsed] = useState(() => window.innerWidth < 768)
  return (
    <div>
      <Navbar onMenuClick={() => setCollapsed((current) => !current)} />
    <div className='flex'>
      <Sidebar collapsed={collapsed} />
      
        <Routes>
          <Route path='/notes' element={<Navigate to='/' replace />} />
          <Route path='/' element={<Notes />} />
          <Route path='/remindeme' element={<RemindMe />} />
          <Route path='/bin' element={<Bin />} />
           <Route path="*" element={<NotFound />} />
        </Routes>
      
    </div>
    </div>
  )
}

export default App
