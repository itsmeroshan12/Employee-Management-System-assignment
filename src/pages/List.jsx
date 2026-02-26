import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getEmployees } from "../services/api";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import "../styles/List.css";

function List() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      navigate("/");
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getEmployees();
        if (data && data.body) {
          setEmployees(data.body);
        }
      } catch (err) {
        setError("Failed to fetch employee data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  const handleRowClick = (employee) => {
    navigate("/details", { state: { employee } });
  };

  const handleViewGraph = () => {
    navigate("/graph");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  if (loading) return <Loader />;

  if (error) {
    return (
      <div className="error-container">
        <Navbar onLogout={handleLogout} />
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="list-container">
      <Navbar onLogout={handleLogout} />
      <div className="list-content">
        <div className="list-header">
          <h1>Employee Directory</h1>
          <button className="graph-btn" onClick={handleViewGraph}>
            📊 View Salary Graph
          </button>
        </div>

        <div className="table-wrapper">
          <table className="employees-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Salary</th>
                <th>City</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp, idx) => (
                <tr
                  key={idx}
                  onClick={() => handleRowClick(emp)}
                  className="employee-row"
                >
                  <td>{emp.id}</td>
                  <td className="name-cell">{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.phone}</td>
                  <td>${emp.salary}</td>
                  <td>{emp.city}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="list-footer">
          <p>Total Employees: <strong>{employees.length}</strong></p>
        </div>
      </div>
    </div>
  );
}

export default List;