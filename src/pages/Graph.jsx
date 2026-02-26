import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getEmployees } from "../services/api";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import "../styles/Graph.css";

function Graph() {
  const [data, setData] = useState([]);
  const [chartType, setChartType] = useState("bar");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      navigate("/");
      return;
    }

    const loadData = async () => {
      try {
        setLoading(true);
        const result = await getEmployees();
        if (result && result.body) {
          const chartData = result.body.slice(0, 10).map((emp) => ({
            name: emp.name,
            salary: parseInt(emp.salary),
            id: emp.id,
          }));
          setData(chartData);
        }
      } catch (err) {
        setError("Failed to load graph data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [navigate]);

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

  const COLORS = [
    "#667eea",
    "#764ba2",
    "#f093fb",
    "#4facfe",
    "#00f2fe",
    "#43e97b",
    "#fa709a",
    "#fee140",
    "#30b0fe",
    "#a29bfe",
  ];

  return (
    <div className="graph-container">
      <Navbar onLogout={handleLogout} />
      <div className="graph-content">
        <button className="back-btn" onClick={() => navigate("/list")}>
          ← Back to List
        </button>

        <div className="graph-card">
          <h1>📊 Salary Analytics</h1>
          <p className="subtitle">
            Displaying salary data for the first 10 employees
          </p>

          <div className="chart-controls">
            <button
              className={`chart-btn ${chartType === "bar" ? "active" : ""}`}
              onClick={() => setChartType("bar")}
            >
              📊 Bar Chart
            </button>
            <button
              className={`chart-btn ${chartType === "line" ? "active" : ""}`}
              onClick={() => setChartType("line")}
            >
              📈 Line Chart
            </button>
            <button
              className={`chart-btn ${chartType === "pie" ? "active" : ""}`}
              onClick={() => setChartType("pie")}
            >
              🥧 Pie Chart
            </button>
          </div>

          <div className="chart-wrapper">
            {chartType === "bar" && (
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ddd" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                  <YAxis />
                  <Tooltip
                    formatter={(value) => `$${value}`}
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "2px solid #667eea",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="salary" fill="#667eea" name="Salary" />
                </BarChart>
              </ResponsiveContainer>
            )}

            {chartType === "line" && (
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ddd" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                  <YAxis />
                  <Tooltip
                    formatter={(value) => `$${value}`}
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "2px solid #667eea",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="salary"
                    stroke="#667eea"
                    strokeWidth={2}
                    name="Salary"
                    dot={{ fill: "#764ba2", r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}

            {chartType === "pie" && (
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) =>
                      `${name}: ${(percent * 100).toFixed(0)}%`
                    }
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="salary"
                  >
                    {data.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `$${value}`} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>

          <div className="stats-section">
            <h3>Summary Statistics</h3>
            <div className="stats-grid">
              <div className="stat-item">
                <label>Total Employees</label>
                <p>{data.length}</p>
              </div>
              <div className="stat-item">
                <label>Average Salary</label>
                <p>
                  $
                  {(
                    data.reduce((sum, emp) => sum + emp.salary, 0) / data.length
                  ).toFixed(2)}
                </p>
              </div>
              <div className="stat-item">
                <label>Highest Salary</label>
                <p>
                  $
                  {Math.max(...data.map((emp) => emp.salary)).toLocaleString()}
                </p>
              </div>
              <div className="stat-item">
                <label>Lowest Salary</label>
                <p>
                  $
                  {Math.min(...data.map((emp) => emp.salary)).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Graph;