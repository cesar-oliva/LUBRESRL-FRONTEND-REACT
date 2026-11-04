import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '@layouts/main_layout';
import Home from '@pages/home_page';
import PaymentsPage from '@features/payments/pages/payment_page';
import ProtectedLayout from './protected_layout';
import SupplierPage from '@features/suppliers/pages/supplier_page';
import NotFound from '@pages/not_found_page';
import LoginForm from '@features/auths/pages/login_page';
import WithholdingGrossPage from '@features/withholdings/pages/withholding_gross_page';
import WithholdingIncomePage from '@features/withholdings/pages/withholding_income_page';
import ShowVacationTripPage from '@features/rrhh/pages/vacation_trip_timeline_page';
import EmployeeListPage from '@features/rrhh/pages/employee_list_page';
import AdminPage from '@features/admin/pages/admin_page';
import ResourcePage from '@features/admin/pages/resource_page';
import RrhhDashboardPage from '@features/rrhh/pages/rrhh_dashboard_page';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <ProtectedLayout />,
    children: [
      {
        path: '/',
        element: <MainLayout />,
        children: [
          { index: true, element: <Home /> },
          { path: 'suppliers', element: <SupplierPage /> },
          { path: 'payments', element: <PaymentsPage /> },
          { path: 'withholding/gross', element: <WithholdingGrossPage /> },
          { path: 'withholding/income', element: <WithholdingIncomePage /> },
          { path: 'rrhh', element: <RrhhDashboardPage /> },
          { path: 'rrhh/vacaciones', element: <ShowVacationTripPage /> },
          { path: 'rrhh/employees', element: <EmployeeListPage /> },
          { path: 'admin', element: <AdminPage /> },
          { path: 'admin/:resourceKey', element: <ResourcePage /> },
          { path: '*', element: <NotFound /> },
        ],
      },
    ],
  },
  {
    path: '/login',
    element: <LoginForm />,
  },
]);
