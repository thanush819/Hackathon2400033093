import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar(){
  const [open, setOpen] = useState(false)
  const links = [
    {to: '/', label: 'Home'},
    {to: '/objectives', label: 'Objectives'},
    {to: '/survey', label: 'Survey Form'},
    {to: '/dashboard', label: 'Dashboard'},
    {to: '/about', label: 'About'},
  ]

  return (
    <header className="sticky top-0 z-40 backdrop-blur-sm bg-white/60 border-b border-slate-100">
      <div className="app-container flex items-center justify-between py-3">
        <div className="flex items-center gap-3">
          <div className="text-2xl font-semibold text-primary-700">Investment Research</div>
          <div className="hidden sm:block text-sm muted">Mutual fund perception study</div>
        </div>

        <nav className="hidden sm:block">
          <ul className="flex items-center gap-2">
            {links.map(l => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  className={({isActive}) => `px-3 py-2 rounded-md text-sm font-medium transition-transform duration-150 transform ${isActive ? 'bg-primary-50 text-primary-700 ring-1 ring-primary-100' : 'text-slate-700 hover:bg-primary-50 hover:text-primary-600 hover:-translate-y-0.5'}`}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sm:hidden">
          <button onClick={()=>setOpen(!open)} aria-label="Toggle menu" className="p-2 rounded-md border border-primary-100 bg-white shadow-sm transition-transform hover:scale-105">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="sm:hidden border-t border-slate-100 bg-white/90 backdrop-blur-sm transition-all duration-200">
          <ul className="flex flex-col gap-1 p-3">
            {links.map(l => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  onClick={()=>setOpen(false)}
                  className={({isActive}) => `block px-3 py-2 rounded-md text-sm ${isActive? 'bg-primary-50 text-primary-700' : 'text-slate-700 hover:bg-primary-50'}`}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
