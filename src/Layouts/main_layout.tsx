import { Outlet } from "react-router-dom";
import Sidebar from "@components/sidebar_components";
import { useState, useEffect } from "react";
import "@styles/main_layout_style.css";

function MainLayout() {
  // Inicializamos desde localStorage si existe, sino false
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    const saved = localStorage.getItem("sidebarCollapsed");
    return saved ? JSON.parse(saved) : false;
  });

  // Guardamos cada vez que cambia collapsed
  useEffect(() => {
    localStorage.setItem("sidebarCollapsed", JSON.stringify(collapsed));
  }, [collapsed]);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
        <main className={`main-content ${collapsed ? "collapsed" : ""}`}>
          <Outlet />
        </main>
    </div>
  );
}

export default MainLayout;