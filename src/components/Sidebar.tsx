import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaInfoCircle,
  FaEnvelope,
  FaUserTie,
  FaChartBar,
  FaBars,
} from "react-icons/fa";
import "../styles/Sidebar.css";

type Props = {
  collapsed: boolean;
  setCollapsed: (value: boolean) => void;
};

export default function Sidebar({ collapsed, setCollapsed }: Props) {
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
          <FaHome /> {!collapsed && <span>Inicio</span>}
        </NavLink>
        <NavLink to="/about" className={linkClass}>
          <FaInfoCircle /> {!collapsed && <span>Acerca de</span>}
        </NavLink>
        <NavLink to="/contact" className={linkClass}>
          <FaEnvelope /> {!collapsed && <span>Contacto</span>}
        </NavLink>
        <NavLink to="/supplier" className={linkClass}>
          <FaUserTie /> {!collapsed && <span>Proveedores</span>}
        </NavLink>
        <NavLink to="/dashboard" className={linkClass}>
          <FaChartBar /> {!collapsed && <span>Dashboard</span>}
        </NavLink>
      </nav>
    </aside>
  );
}