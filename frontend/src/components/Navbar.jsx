import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Map,
  Camera,
  MessageCircle,
  ShieldAlert,
    Building2,
    
} from "lucide-react";

function Navbar() {
  const links = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard,
    },
    {
      name: "Flood Map",
      path: "/map",
      icon: Map,
    },
    {
      name: "Report Flood",
      path: "/report",
      icon: Camera,
    },
    {
      name: "AI Assistant",
      path: "/assistant",
      icon: MessageCircle,
    },
    {
      name: "SOS",
      path: "/sos",
      icon: ShieldAlert,
    },
    {
      name: "Shelters",
      path: "/shelters",
      icon: Building2,
    },
  ];

  return (
    <header className="navbar">
      <div className="brand">
        <div className="brand-icon">🌊</div>

        <div>
          <h2>Flood Intelligence</h2>
          <span>Early Warning & Response</span>
        </div>
      </div>

      <nav className="nav-links">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <Icon size={18} />
              <span>{link.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="system-status">
        <span className="status-dot"></span>
        System Online
      </div>
    </header>
  );
}

export default Navbar;