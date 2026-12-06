import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";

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
