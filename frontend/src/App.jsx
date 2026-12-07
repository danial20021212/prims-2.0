import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import GisMap from './pages/GisMap'

const App = () => {
  const [active, setActive] = useState('Dashboard')

  return (
    <div className='flex h-screen'>
      <Sidebar active={active} onSelect={setActive} />

      <main className='flex-1 min-w-0'>
        {active === 'GIS Map' ? (
          <GisMap />
        ) : (
          <h2 className='p-6 text-2xl font-semibold text-cyan-600'>{active}</h2>
        )}
      </main>
    </div>
  )
}

export default App