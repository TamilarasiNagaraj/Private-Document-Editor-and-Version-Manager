import { useEffect } from "react";
import { Outlet, useNavigate, Link } from "react-router-dom";

export default function DashboardLayout({ isAuthenticated, setIsAuthenticated }) {
  const navigate = useNavigate();

  // Guard Route: Redirect to /login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  const logout = () => {
    setIsAuthenticated(false);
    navigate("/login");
  };

  return (
    <div>
      {/* Header */}
      <header style={{ background: "#222", padding: "10px", color: "white" }}>
        <h2>Document Manager</h2>
        <button onClick={logout} style={{ marginLeft: "20px" }}>Logout</button>
      </header>

      {/* Sidebar + Main Content */}
      <div style={{ display: "flex" }}>
        <aside
          style={{
            width: "200px",
            padding: "20px",
            background: "#eee",
            height: "100vh"
          }}
        >
          <ul>
            <li><Link to="/app">Documents</Link></li>
            <li><Link to="/app/edit">Edit Document</Link></li>
          </ul>
        </aside>

        {/* 🧩 Nested Routes Rendered Here */}
        <main style={{ padding: "20px", flexGrow: 1 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
