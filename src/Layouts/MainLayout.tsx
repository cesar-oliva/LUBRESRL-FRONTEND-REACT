import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { useState } from "react";
import Header from "../components/Header";
import "../styles/MainLayout.css";

export default function MainLayout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
        <main className={`main-content ${collapsed ? "collapsed" : ""}`}>
          <Outlet />
        </main>
    </div>
  );
}
