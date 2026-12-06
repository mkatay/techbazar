import React from 'react'
import { NavLink } from 'react-router'
import { GrTechnology } from "react-icons/gr";


export const Header = () => {

  const navLinkClass = ({ isActive }) =>`btn ${isActive ? "bg-fuchsia-100" : "" }`
  const navLinkIconClass = ({ isActive }) =>`btn btn-circle ${isActive ? "bg-fuchsia-100" : "" }`

  return (
    <header className="bg-white shadow-sm">
      <div className="navbar max-w-7xl mx-auto px-4">
        <div className="hidden sm:block flex-1">
          <NavLink to="/" className="text-2xl font-bold text-fuchsia-600">
           <GrTechnology/>
          </NavLink>
        </div>

        <div className="flex items-center gap-2">
          <NavLink to="/" className={navLinkClass}> Kezdőlap</NavLink>

          <NavLink to="/" className={navLinkClass}>Termékek</NavLink>

          
        </div>

      </div>
</header>
  )
}


