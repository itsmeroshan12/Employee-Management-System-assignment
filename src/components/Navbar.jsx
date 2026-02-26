import { useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar({ onLogout }) {
  const navigate = useNavigate();
  const user = localStorage.getItem("user");

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <h2 className="navbar-title" onClick={() => navigate("/list")}>
          👥 Employee Management
        </h2>
        <div className="navbar-right">
          {user && <span className="user-info">Welcome, {user}</span>}
          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;