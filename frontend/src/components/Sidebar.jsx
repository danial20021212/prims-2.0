import React from 'react'

const menuItems = ['Dashboard', 'GIS Map', 'Reports', 'Settings']

const Sidebar = ({ active, onSelect }) => {
  return (
    <aside className='w-64 shrink-0 bg-slate-900 text-slate-300 p-4'>
      <h1 className='text-xl font-bold text-cyan-400 mb-6 px-3'>My App</h1>

      <nav className='flex flex-col gap-1'>
        {menuItems.map((item) => (
          <button
            key={item}
            type='button'
            onClick={() => onSelect(item)}
            className={`text-left px-3 py-2 rounded-lg transition-colors ${
              active === item
                ? 'bg-cyan-600 text-white'
                : 'hover:bg-slate-800 hover:text-white'
            }`}
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar