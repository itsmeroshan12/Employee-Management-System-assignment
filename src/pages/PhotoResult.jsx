import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/PhotoResult.css";

function PhotoResult() {
  const location = useLocation();
  const navigate = useNavigate();
  const image = location.state?.image;
  const employee = location.state?.employee;

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = image;
    link.download = `${employee?.name || "photo"}_${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  if (!image) {
    return (
      <div className="photo-result-container">
        <Navbar onLogout={handleLogout} />
        <div className="result-content">
          <div className="error-message">No image captured</div>
          <button
            className="back-to-list-btn"
            onClick={() => navigate("/list")}
          >
            Back to List
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="photo-result-container">
      <Navbar onLogout={handleLogout} />
      <div className="result-content">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Retake Photo
        </button>

        <div className="result-card">
          <h1>✅ Photo Captured Successfully</h1>
          {employee && (
            <p className="employee-info">Employee: {employee.name}</p>
          )}

          <div className="image-wrapper">
            <img src={image} alt="Captured" className="captured-image" />
          </div>

          <div className="result-actions">
            <button className="download-btn" onClick={handleDownload}>
              💾 Download Photo
            </button>
            <button
              className="continue-btn"
              onClick={() => navigate("/list")}
            >
              ✓ Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PhotoResult;