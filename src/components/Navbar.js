import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login"); // 🔥 redirect
  };

  return (
    <nav className="navbar">
      <h3>Smart Expense Splitter</h3>
      <button onClick={handleLogout}>Logout</button>
    </nav>
  );
}
