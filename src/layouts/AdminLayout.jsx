import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/admin/AdminSidebar";

function AdminLayout() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "260px 1fr",
        minHeight: "100vh",
      }}
    >
      <AdminSidebar />

      <main
        style={{
          padding: "40px",
          background: "#f4f4f4",
        }}
      >
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;