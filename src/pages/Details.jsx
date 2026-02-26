import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/Details.css";

function Details() {
  const location = useLocation();
  const navigate = useNavigate();
  const employee = location.state?.employee;

  if (!employee) {
    return (
      <div className="details-container">
        <Navbar onLogout={() => navigate("/")} />
        <div className="error-message">Employee data not found</div>
      </div>
    );
  }

  const handleCapturePhoto = () => {
    navigate("/photo", { state: { employee } });
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="details-container">
      <Navbar onLogout={handleLogout} />
      <div className="details-content">
        <button className="back-btn" onClick={() => navigate("/list")}>
          ← Back to List
        </button>

        <div className="details-card">
          <h1>{employee.name}</h1>
          <div className="details-grid">
            <div className="detail-item">
              <label>Employee ID</label>
              <p>{employee.id}</p>
            </div>
            <div className="detail-item">
              <label>Email</label>
              <p>{employee.email}</p>
            </div>
            <div className="detail-item">
              <label>Phone</label>
              <p>{employee.phone}</p>
            </div>
            <div className="detail-item">
              <label>City</label>
              <p>{employee.city}</p>
            </div>
            <div className="detail-item">
              <label>Salary</label>
              <p className="salary">${employee.salary}</p>
            </div>
            <div className="detail-item">
              <label>Department</label>
              <p>{employee.department || "N/A"}</p>
            </div>
          </div>

          <div className="details-actions">
            <button className="capture-btn" onClick={handleCapturePhoto}>
              📷 Capture Employee Photo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Details;