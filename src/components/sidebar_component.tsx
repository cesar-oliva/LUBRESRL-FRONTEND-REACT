import { useState, useEffect } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import {
  FaHome,
  FaInfoCircle,
  FaEnvelope,
  FaUserTie,
  FaRocket,   
  FaBars,
  FaChevronDown,
  FaChevronUp,
  FaChartBar,
  FaSignOutAlt,
  FaMoon,
  FaSun,
  FaCopy,
  FaIdBadge,
  FaCoins,
  FaFileAlt,
  FaSitemap,
  FaCog,
} from 'react-icons/fa';
import '@styles/sidebar_style.css';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Sidebar({ collapsed, setCollapsed }: SidebarProps) {
  const [openSubmenu, setOpenSubmenu] = useState(false);
  const [openHrSubmenu, setOpenHrSubmenu] = useState(false);
  const [openSupplierSubmenu, setOpenSupplierSubmenu] = useState(false);
  const [openWithholdingSubmenu, setOpenWithholdingSubmenu] = useState(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  const navigate = useNavigate();

  // Aplicar clase dark al body
  useEffect(() => {
    const body = document.body;
    if (darkMode) {
      body.classList.add('dark');
    } else {
      body.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  const toggleSubmenu = () => {
    if (collapsed) {
      setCollapsed(false);
      setTimeout(() => setOpenSubmenu(true), 300);
    } else {
      setOpenSubmenu((prev) => !prev);
    }
  };

  // === Toggle HR submenu ===
  const toggleRrhhSubmenu = () => {
    if (collapsed) {
      setCollapsed(false);
      setTimeout(() => setOpenHrSubmenu(true), 300);
    } else {
      setOpenHrSubmenu((prev) => !prev);
    }
  };

  // === Toggle Supplier submenu ===
  const toggleSupplierSubmenu = () => {
    if (collapsed) {
      setCollapsed(false);
      setTimeout(() => setOpenSupplierSubmenu(true), 300);
    } else {
      setOpenSupplierSubmenu((prev) => !prev);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    navigate('/login', { replace: true });
  };

  const toggleSidebar = () => {
    setCollapsed((prev) => {
      const newState = !prev;
      localStorage.setItem('sidebarCollapsed', JSON.stringify(newState));
      return newState;
    });
  };

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  // Función para toggle
  const toggleWithholdingSubmenu = () =>
    setOpenWithholdingSubmenu((prev) => !prev);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    'sidebar-link' + (isActive ? ' active' : '');

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        {!collapsed && (
          <div className="sidebar-brand">
            <img 
              src="https://img.magnific.com/vector-premium/vector-diseno-logotipo-minimalista-abstracto-creativo-elegante-cualquier-empresa-marca_1287271-12471.jpg?semt=ais_hybrid&w=740&q=80" 
              alt="Logo" 
              className="sidebar-logo" 
            />
            <h2 className="sidebar-title">{import.meta.env.VITE_APP_NAME}</h2>
          </div>
        )}
        <button className="toggle-btn" onClick={toggleSidebar}>
          <FaBars />
        </button>
      </div>

      <nav>
        <NavLink to="/" className={linkClass}>
          <FaHome />
          {!collapsed && <span>Inicio</span>}
        </NavLink>

        <div className="submenu-group">
          <div className="sidebar-link submenu-toggle" onClick={toggleRrhhSubmenu}>
            <FaSitemap/>
            {!collapsed && (
              <div className="submenu-label">
                <span>Recursos Humanos</span>
                {openHrSubmenu ? <FaChevronUp /> : <FaChevronDown />}
              </div>
            )}
          </div>

          {!collapsed && openHrSubmenu && (
            <div className="submenu-items">
              <NavLink to="/rrhh" className={linkClass}>
                <FaIdBadge />
                <span className="submenu-text">Panel RRHH</span>
              </NavLink>
              <NavLink to="/admin/employees" className={linkClass}>
                <FaIdBadge />
                <span className="submenu-text">Empleados</span>
              </NavLink>
              <NavLink to="/admin/contracts" className={linkClass}>
                <FaIdBadge />
                <span className="submenu-text">Contratos</span>
              </NavLink>
              <NavLink to="/rrhh/vacaciones" className={linkClass}>
                <FaIdBadge />
                <span className="submenu-text">Vacaciones</span>
              </NavLink>
            </div>
          )}
        </div>

        <div className="submenu-group">
          <div className="sidebar-link submenu-toggle" onClick={toggleSupplierSubmenu}>
            <FaUserTie />
            {!collapsed && (
              <div className="submenu-label">
                <span>Suministro</span>
                {openSupplierSubmenu ? <FaChevronUp /> : <FaChevronDown />}
              </div>
            )}
          </div>

          {!collapsed && openSupplierSubmenu && (
            <div className="submenu-items">
              <NavLink to="/suppliers" className={linkClass}>
                <FaIdBadge />
                <span className="submenu-text">Proveedores</span>
              </NavLink>
              <NavLink to="/payments" className={linkClass}>
                <FaCoins />
                <span className="submenu-text">Pagos</span>
              </NavLink>
              <NavLink
                to="#"
                className="sidebar-link submenu-toggle"
                onClick={toggleWithholdingSubmenu}
              >
                <FaCopy />
                <span className="submenu-text">Retenciones</span>
                {openWithholdingSubmenu ? <FaChevronUp /> : <FaChevronDown />}
              </NavLink>

              {openWithholdingSubmenu && (
                <div className="submenu-items nested">
                  <NavLink to="/withholding/gross" className={linkClass}>
                    <FaFileAlt />
                    <span className="submenu-text">IIBB</span>
                  </NavLink>
                  <NavLink to="/withholding/income" className={linkClass}>
                    <FaFileAlt />
                    <span className="submenu-text">Ganancias</span>
                  </NavLink>
                </div>
              )}
              <NavLink to="/dashboard" className={linkClass}>
                <FaChartBar />
                <span className="submenu-text">Dashboard</span>
              </NavLink>
            </div>
          )}
        </div>

        <NavLink to="/admin" className={linkClass}>
          <FaCog />
          {!collapsed && <span>Administración</span>}
        </NavLink>

        <button className="btn-logout" onClick={handleLogout}>
          <FaSignOutAlt />
          {!collapsed && <span>Logout</span>}
        </button>

        {/* Dark Mode toggle */}
        <li
          className={`sidebar-link mode ${collapsed ? 'collapsed' : ''}`}
          onClick={toggleDarkMode}
        >
          <div className="moon-sun">
            {darkMode ? (
              <FaSun className="icon sun" />
            ) : (
              <FaMoon className="icon moon" />
            )}
          </div>
          {!collapsed && (
            <>
              <span className="submenu-text">
                {darkMode ? 'Light Mode' : 'Dark Mode'}
              </span>
              <div className="toggle-switch">
                <span
                  className="switch"
                  style={{
                    transform: darkMode ? 'translateX(22px)' : 'translateX(0)',
                  }}
                />
              </div>
            </>
          )}
        </li>
      </nav>
    </aside>
  );
}
