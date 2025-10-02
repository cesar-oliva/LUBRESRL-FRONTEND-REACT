import { useEffect, useState } from 'react';
import { FaSun, FaMoon, FaUserCircle } from 'react-icons/fa';
import '@styles/header_style.css';

export default function Header() {
  const [darkMode, setDarkMode] = useState(false);

  // Al montar el componente, lee el modo guardado en localStorage
  useEffect(() => {
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode === 'true') {
      setDarkMode(true);
      document.body.classList.add('dark-theme');
    }
  }, []);

  // Cambia el modo y guarda en localStorage
  const toggleDarkMode = () => {
    if (darkMode) {
      document.body.classList.remove('dark-theme');
      localStorage.setItem('darkMode', 'false');
      setDarkMode(false);
    } else {
      document.body.classList.add('dark-theme');
      localStorage.setItem('darkMode', 'true');
      setDarkMode(true);
    }
  };

  return (
    <header className="app-header">
      <div
        className="theme-toggle"
        onClick={toggleDarkMode}
        role="button"
        aria-label="Toggle dark mode"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && toggleDarkMode()}
      >
        {darkMode ? (
          <FaSun size={24} color="#FFD700" />
        ) : (
          <FaMoon size={24} color="#4A4A4A" />
        )}
      </div>
      <div className="user-icon">
        <FaUserCircle size={28} />
      </div>
    </header>
  );
}
