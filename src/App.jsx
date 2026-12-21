import React, { useState } from 'react'
import Navbar from './components/layouts/Navbar'
import Sidebar from './components/layouts/Sidebar'
import { Navigate, Route, Routes } from 'react-router-dom'
import Notes from './pages/Notes'
import Reminder from './pages/Reminder'
import Bin from './pages/Bin'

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
          <Route path='/reminders' element={<Reminder />} />
          <Route path='/bin' element={<Bin />} />
        </Routes>
      
    </div>
    </div>
  )
}

export default App
