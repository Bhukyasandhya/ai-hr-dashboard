import { NavLink, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");   // ✅ remove JWT token
    navigate("/login");                 // ✅ redirect to login
  };

  return (
    <div
      style={{
        width: "220px",
        background: "#1e293b",
        color: "#fff",
        padding: "20px",
        minHeight: "100vh",
      }}
    >
      <h2 style={{ marginBottom: "30px" }}>AI HR</h2>

      <nav style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <NavLink
          to="/dashboard"
          style={{ color: "#fff", textDecoration: "none" }}
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/employees"
          style={{ color: "#fff", textDecoration: "none" }}
        >
          Employees
        </NavLink>

        <NavLink
          to="/analytics"
          style={{ color: "#fff", textDecoration: "none" }}
        >
          Analytics
        </NavLink>

        <NavLink
          to="/settings"
          style={{ color: "#fff", textDecoration: "none" }}
        >
          Settings
        </NavLink>

        {/* ✅ LOGOUT BUTTON */}
        <button
          onClick={handleLogout}
          style={{
            marginTop: "30px",
            padding: "10px",
            background: "#ef4444",
            color: "#fff",
            border: "none",
            cursor: "pointer",
            borderRadius: "6px",
          }}
        >
          Logout
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;
