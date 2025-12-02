import { useEffect, useState } from "react";

const Analytics = () => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/employees")
      .then((res) => res.json())
      .then((data) => setEmployees(data))
      .catch((err) => console.log(err));
  }, []);

  const totalEmployees = employees.length;

  return (
    <div>
      <h1>Analytics</h1>
      <p style={{ color: "gray" }}>Real-time workforce insights</p>

      {/* Stats Cards */}
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div style={cardStyle}>Total Employees<br /><b>{totalEmployees}</b></div>
        <div style={cardStyle}>Active Employees<br /><b>{totalEmployees}</b></div>
        <div style={cardStyle}>Inactive Employees<br /><b>0</b></div>
      </div>

      {/* Employees List */}
      <h3 style={{ marginTop: "30px" }}>Employees in System</h3>
      {employees.map((emp) => (
        <p key={emp._id}>
          {emp.name} — {emp.role}
        </p>
      ))}
    </div>
  );
};

const cardStyle = {
  background: "#0f172a",
  color: "#fff",
  padding: "20px",
  borderRadius: "10px",
  width: "200px",
  textAlign: "center",
  fontSize: "18px"
};

export default Analytics;
