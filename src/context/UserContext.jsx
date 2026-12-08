
import React, { createContext, useEffect, useState } from 'react';
import { onAuthStateChanged,signOut} from 'firebase/auth';
import { auth } from '../firebase';
//import Cookies from "universal-cookie";
//const cookies = new Cookies(); //to set and get cookies from the browser

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
//const [isAuth, setIsAuth] = useState(cookies.get("auth-token")); //true vagy false lesz
  const [user, setUser] = useState(null);
  //const [msg,setMsg]=useState({auth:null})
  //const [admin,setAdmin]=useState(false)
  //const [role,setRole]=useState(null)


  const logoutUser=async ()=>{
    await signOut(auth)   
    //cookies.remove("auth-token");
  }

  useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => setUser(currentUser));
    return () => unsubscribe();
  }, []);

//!!- logikai változóvá alakítja a változót          
    return (
    <UserContext.Provider value={{user,isLoggedIn:!!user,logoutUser/*,admin,setAdmin,role,msg,setMsg,setRole*/}}>                       
      {children}
    </UserContext.Provider>
  );
};