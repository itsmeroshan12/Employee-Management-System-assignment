import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (username === "testuser" && password === "Test123") {
      localStorage.setItem("user", username);
      navigate("/list");
    } else {
      setError("Invalid username or password. Use 'testuser' / 'Test123'");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Employee Management System</h1>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <div className="demo-creds">
          <p className="demo-title">Demo Credentials:</p>
          <p>Username: <strong>testuser</strong></p>
          <p>Password: <strong>Test123</strong></p>
        </div>
      </div>
    </div>
  );
}

export default Login;