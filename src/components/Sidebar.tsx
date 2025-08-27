import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaInfoCircle,
  FaEnvelope,
  FaUserTie,
  FaBars,
  FaChevronDown,
  FaChevronUp,
  FaChartBar,
} from "react-icons/fa";
import "../styles/Sidebar.css";

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Sidebar({ collapsed, setCollapsed }: SidebarProps) {
  const [openSubmenu, setOpenSubmenu] = useState(false);

  const toggleSubmenu = () => {
    if (collapsed) {
      setCollapsed(false);
      setTimeout(() => setOpenSubmenu(true), 300);
    } else {
      setOpenSubmenu(prev => !prev);
    }
  };

  const linkClass = ({ isActive }: { isActive: boolean }) =>
  "sidebar-link" + (isActive ? " active" : "");

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        {!collapsed && <h2 className="sidebar-title">SARHA</h2>}
        <button className="toggle-btn" onClick={() => setCollapsed(!collapsed)}>
          <FaBars />
        </button>
      </div>

      <nav>
        <NavLink to="/" className={linkClass}>
          <FaHome />
          {!collapsed && <span>Inicio</span>}
        </NavLink>

        {/* Submenú Gestión */}
        <div className="submenu-group">
          <div className="sidebar-link submenu-toggle" onClick={toggleSubmenu}>
            <FaUserTie />
            {!collapsed && (
              <div className="submenu-label">
                <span>Suministro</span>
                {openSubmenu ? <FaChevronUp /> : <FaChevronDown />}
              </div>
            )}
          </div>

          {!collapsed && openSubmenu && (
            <div className="submenu-items">
              <NavLink to="/supplier" className={linkClass}>
                <span className="submenu-text">Proveedores</span>
              </NavLink>
              <NavLink to="/dashboard" className={linkClass}>
                <FaChartBar />
                <span className="submenu-text">Dashboard</span>
              </NavLink>
            </div>
          )}
        </div>

        <NavLink to="/about" className={linkClass}>
          <FaInfoCircle />
          {!collapsed && <span>Acerca de</span>}
        </NavLink>
        <NavLink to="/contact" className={linkClass}>
          <FaEnvelope />
          {!collapsed && <span>Contacto</span>}
        </NavLink>
      </nav>
    </aside>
  );
}
