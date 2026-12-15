import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { getAccessToken, getProfile } from "../services/authService";
export default function ProtectedRoute() {
  const [status, setStatus] = useState("checking");
  useEffect(() => {
    const verifyUser = async () => {
      const token = getAccessToken();
      if (!token) {
        setStatus("unauthenticated");
        return;
      }
      try {
        await getProfile();
        setStatus("authenticated");
      } catch (error) {
        localStorage.removeItem("accessToken");
        sessionStorage.removeItem("accessToken");
        setStatus("unauthenticated");
      }
    };
    verifyUser();
  }, []);
  if (status === "checking") {
    return <div>Loading...</div>;
  }
  if (status === "unauthenticated") {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}
