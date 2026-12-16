import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { Navigate } from "react-router";

export const AdminRoute = () => {
  const { userData } = useContext(UserContext);

  return (
    <>
   { userData.role === "admin" ? <Outlet /> : <Navigate to="/" replace />}
    </>
  )
};