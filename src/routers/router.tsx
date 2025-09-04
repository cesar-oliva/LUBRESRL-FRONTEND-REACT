import { createBrowserRouter } from "react-router-dom";
import MainLayout from "@layouts/main_layout";
import Home from "@pages/home_page";
import About from "@pages/about_page";
import Contact from "@pages/contact_page";
import DashboardPage from "@features/withholdings/pages/dashboard_page";
import PaymentsPage from "@features/payments/pages/payment_page";
import ProtectedRoute from "./protected_router";
import SupplierPage from "@features/suppliers/pages/supplier_page";
import NotFound from "@pages/not_found_page";
import LoginForm from "@features/auths/pages/login_page";
import WithholdingGrossPage from "@features/withholdings/pages/withholding_gross__page";
import WithholdingIncomePage from "@features/withholdings/pages/withholding_income__page";


export const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginForm />,
  },
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      { path: "suppliers", element: <SupplierPage /> },
      { path: "payments", element: <PaymentsPage /> },
      { path: "/withholding/gross", element: <WithholdingGrossPage /> },
      { path: "/withholding/income", element: <WithholdingIncomePage /> },
      { path: "dashboard", element: <DashboardPage /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
