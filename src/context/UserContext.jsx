
import React, { createContext, useEffect, useState } from 'react';
import { onAuthStateChanged,signOut} from 'firebase/auth';
import { auth } from '../firebase';
import { getUserContact } from '../api';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  //A Firebase onAuthStateChanged() aszinkron módon állapítja meg a bejelentkezési állapotot. 
  //Emiatt  érdemes egy loading állapotot is kezelni.
 
  const logoutUser=async ()=>{
    await signOut(auth)   
   }

  useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth,async (currentUser) =>{ 
          setUser(currentUser)
           if (currentUser) {
                const data =await  getUserContact(currentUser.uid);
                setUserData(data);
            } else {
                setUserData(null);
            }

          setLoading(false)
        });
   
    return () => unsubscribe();
  }, []);

//!!- logikai változóvá alakítja a változót          
    return (
    <UserContext.Provider value={{user,isLoggedIn:!!user,logoutUser,loading,userData}}>                       
      {children}
    </UserContext.Provider>
  );
};