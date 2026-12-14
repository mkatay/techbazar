
import React, { createContext, useEffect, useState } from 'react';
import { onAuthStateChanged,signOut} from 'firebase/auth';
import { auth } from '../firebase';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  //A Firebase onAuthStateChanged() aszinkron módon állapítja meg a bejelentkezési állapotot. 
  //Emiatt  érdemes egy loading állapotot is kezelni.
 
  const logoutUser=async ()=>{
    await signOut(auth)   
   }

  useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) =>{ 
          setUser(currentUser)
          setLoading(false)
        });
   
    return () => unsubscribe();
  }, []);

//!!- logikai változóvá alakítja a változót          
    return (
    <UserContext.Provider value={{user,isLoggedIn:!!user,logoutUser,loading/*,admin,setAdmin,role,msg,setMsg,setRole*/}}>                       
      {children}
    </UserContext.Provider>
  );
};