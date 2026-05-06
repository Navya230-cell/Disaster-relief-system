import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Dashboard" },
    { path: "/add", label: "Add Request" },
    { path: "/view", label: "View Requests" },
    { path: "/search", label: "Search" },
    { path: "/priority", label: "Priority" },
    { path: "/heap", label: "Heap View" },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">☁️</div>
        <div>
          <div className="brand-title">Disaster Relief</div>
          <div className="brand-subtitle">Management Dashboard</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`sidebar-link ${
              location.pathname === item.path ? "active-link" : ""
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

export default Navbar;