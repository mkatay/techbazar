import React from 'react'
import { NavLink, useNavigate } from 'react-router'
import { GrTechnology } from "react-icons/gr";
import { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { FaCircleUser, FaRightFromBracket, FaRightToBracket } from 'react-icons/fa6';


export const Header = () => {
   const { user, isLoggedIn, logoutUser } = useContext(UserContext);

  const navLinkClass = ({ isActive }) =>`uppercase ${isActive ? "text-amber-300" : "text-amber-100" }`
  const navigate=useNavigate()
  user && console.log(user);

  const handleLogout=async ()=>{
    await logoutUser()
      console.log("Kijelentkezés után");
   
    navigate('/')
  }

  return (
    <header className="bg-gray-800 shadow-sm">
      <div className="navbar max-w-7xl mx-auto px-4">
        <div className="flex-1">
          <NavLink to="/" className="text-2xl font-bold text-slate-100">
           <GrTechnology/>
          </NavLink>
        </div>

        <div className="flex items-center gap-4
         ">
          <NavLink to="/" className={navLinkClass}> Kezdőlap</NavLink>

          <NavLink to="/products" className={navLinkClass}>Termékek</NavLink>

          {isLoggedIn ? 
          <>
          <span className="text-white text-sm flex flex-col items-center ">
            <FaCircleUser/>
            <span className='text-[8px]'>{user.displayName}</span>
          </span>    
          <button onClick={handleLogout} title="Kijelentkezés" className='text-amber-100'><FaRightFromBracket size={22} /></button>
          </>
        : 
          <NavLink to="/login" className={navLinkClass}><FaRightToBracket size={22} /></NavLink>
        }        
        </div>

      </div>
</header>
  )
}


