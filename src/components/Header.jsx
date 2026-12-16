import React from 'react'
import { NavLink, useNavigate } from 'react-router'
import { GrTechnology } from "react-icons/gr";
import { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { FaCircleUser, FaRightFromBracket, FaRightToBracket } from 'react-icons/fa6';
import { MdLogin, MdLogout } from 'react-icons/md';


export const Header = () => {
   const { user, isLoggedIn, logoutUser,userData } = useContext(UserContext);
console.log(userData);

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

          
        {userData && userData?.role === "admin" &&
          <NavLink to="/admin" className={navLinkClass}>Admin</NavLink>
        }

        {isLoggedIn  ?
        <>
          <NavLink to="/add-product" className={navLinkClass}>
            Hirdetés feladása
          </NavLink>

          <div className="w-10 rounded-full ">
           {userData?.photoURL &&   <img key={userData.photoURL} className='rounded-full' src={userData.photoURL} alt={userData.name} 
            onLoad={() => console.log("Profilkép betöltve")}
            onError={() => console.log("Profilkép betöltési hiba")}
           /> }
          </div>
          <button className="text-amber-100" onClick={handleLogout} ><MdLogout /></button>
          </>
        :
           <NavLink to="/login"  className={navLinkClass}><MdLogin /></NavLink>
        }

        
        </div>

      </div>
</header>
  )
}


