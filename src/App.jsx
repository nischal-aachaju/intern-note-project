import React from 'react'
import Navbar from './components/layouts/Navbar'
import Sidebar from './components/layouts/Sidebar'
import { Navigate, Route, Routes } from 'react-router-dom'
import Notes from './pages/Notes'
import Reminder from './pages/Reminder'
import Bin from './pages/Bin'

const App = () => {
  return (
    <div>
    <Navbar/>
    <div className='flex'>
      <Sidebar/>
      <main className='flex-1'>
        <Routes>
          <Route path='/' element={<Navigate to='/notes' replace />} />
          <Route path='/notes' element={<Notes />} />
          <Route path='/reminders' element={<Reminder />} />
          <Route path='/bin' element={<Bin />} />
        </Routes>
      </main>
    </div>
    </div>
  )
}

export default App
