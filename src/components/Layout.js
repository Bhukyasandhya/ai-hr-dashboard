import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

const Layout = () => {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />

      {/* Main Content */}
      <div style={{ flex: 1, padding: "30px", background: "#f8fafc" }}>
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
