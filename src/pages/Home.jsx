import { useNavigate } from "react-router-dom";
import { logout } from "../services/authService";

export default function Home() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div>
      <h1>Home</h1>

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}