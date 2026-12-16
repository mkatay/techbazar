import { addDoc, collection, getDocs, onSnapshot, query, where } from "firebase/firestore";
import { db } from "./firebase";
import { doc,getDoc, setDoc, serverTimestamp } from "firebase/firestore";


export const getCategories = async () => {
  try {
    const result = await getDocs(collection(db, "categories"));
       if (!result.empty) {
            const categList = result.docs.map((doc) => ({id: doc.id, ...doc.data()}));//az azonosító nincs benne a result.docs objektumban
            return categList
       }
  } catch (error) {
        console.error("Firebase hiba!");
        console.error("Hibakód:", error.code);
        console.error("Hibaüzenet:", error.message);
  }
};
export const getConditions = async () => {
  try {
    const result = await getDocs(collection(db, "conditions"));
       if (!result.empty) {
            const conditionsList = result.docs.map((doc) => ({id: doc.id, ...doc.data()}));//az azonosító nincs benne a result.docs objektumban
            return conditionsList
       }
  } catch (error) {
        console.error("Hibaüzenet:", error.message);
  }
};

export const saveUser=async (user)=>{
    try {
        const userRef=doc(db,"users",user.uid)
        const userDoc=await getDoc(userRef)
        if(!userDoc.exists()){
            await setDoc(doc(db, "users", user.uid), {
                name: user.displayName,
                email: user.email,
                photoURL: user.photoURL,
                role: "user",
                createdAt:serverTimestamp()
            });
        }
        return true
    } catch (error) {
        console.log(error.message);
        
    }
}

export const addProduct = async (product) => {
  const docRef = await addDoc(collection(db, "products"), {...product, createdAt: serverTimestamp()  });
  return docRef.id;
};

/*export const getProductsRealtime = (callback,filter={}) => {
  return onSnapshot(collection(db, "products"), (snapshot) => {
                                            const productList = snapshot.docs.map((doc) => ({ id: doc.id,  ...doc.data()  }));
                                            callback(productList);
                                            }
  ) }
                                            */

export const getProductsRealtime = (callback, filter = {}) => {
  console.log(filter);
  
  let productsQuery = collection(db, "products");
  const conditions = [];
  if (filter.categoryId) conditions.push(where("categoryId", "==", filter.categoryId))
  if (filter.searchedTitle) {
    conditions.push(where("title_tolowercase", ">=", filter.searchedTitle.toLowerCase()));
    conditions.push(where("title_tolowercase", "<=", filter.searchedTitle.toLowerCase()  + "\uf8ff"));//hogy a keresett szöveggel kezdődő címeket is megkapjuk
  }
  if (conditions.length > 0) productsQuery = query(productsQuery, ...conditions)
  return onSnapshot(productsQuery, (snapshot) => {
    const productList = snapshot.docs.map((doc) => ({id: doc.id,...doc.data()}));
    callback(productList);
  });
};



export const getUserContact=async (userId)=>{
  console.log("userId:", userId);
  try {
    const result=await getDoc(doc(db,"users",userId))
    if(result.exists()) return result.data()
  } catch (error) {
     console.log(error.message);
  }

}