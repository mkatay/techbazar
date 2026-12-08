import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router";

const provider = new GoogleAuthProvider();

export const Login = () => {
    const navigate=useNavigate()

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, provider);

       const success = await saveUser(result.user);

      if (success) {
        navigate('/');
      }
 
    } catch (error) {
      console.error("Bejelentkezési hiba:", error);
    }
  };

  return (
    <div className="flex justify-center mt-10">
      <button onClick={handleLogin} className="btn btn-primary">
        Bejelentkezés Google-fiókkal
      </button>
    </div>
  );
};