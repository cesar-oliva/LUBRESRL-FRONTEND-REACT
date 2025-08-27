import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../Layouts/MainLayout";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Dashboard from "../pages/Dashboard";
import ProtectedRoute from "../router/ProtectedRoute";
import SupplierPage from "../features/suppliers/pages/SuppliersPage";
import NotFound from "../pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
        { index: true, element: <Home /> }, // Ruta: "/"
        { path: "about", element: <About /> }, // Ruta: "/about"
        { path: "contact", element: <Contact /> }, // Ruta: "/contact"
        { path: "supplier", element: <SupplierPage /> }, // Ruta: "/supplier"
        {
            path: "dashboard",
            element: (
            <ProtectedRoute>
                <Dashboard />
            </ProtectedRoute>
            ),
        },
        { path: "*", element: <NotFound /> }, // 404
    ],
  },
]);

