import Webcam from "react-webcam";
import { useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/Photo.css";

function Photo() {
  const webcamRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const employee = location.state?.employee;
  const [isCameraReady, setIsCameraReady] = useState(false);

  const capturePhoto = () => {
    if (webcamRef.current) {
      const image = webcamRef.current.getScreenshot();
      navigate("/photo-result", { state: { image, employee } });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="photo-container">
      <Navbar onLogout={handleLogout} />
      <div className="photo-content">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="photo-card">
          <h1>📷 Capture Employee Photo</h1>
          {employee && (
            <p className="employee-name">Employee: {employee.name}</p>
          )}

          <div className="webcam-wrapper">
            <Webcam
              audio={false}
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              width={500}
              height={400}
              onLoadingMetadata={() => setIsCameraReady(true)}
              className="webcam"
            />
            {!isCameraReady && (
              <div className="camera-loading">
                🎥 Initializing camera...
              </div>
            )}
          </div>

          <div className="photo-actions">
            <button
              className="capture-btn"
              onClick={capturePhoto}
              disabled={!isCameraReady}
            >
              📸 Capture Photo
            </button>
            <button
              className="cancel-btn"
              onClick={() => navigate("/details", { state: { employee } })}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Photo;