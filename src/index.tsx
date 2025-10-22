import React from 'react';
import ReactDOM from 'react-dom/client';
import { ErrorBoundary } from '@components/error_boundary';
import { RouterProvider } from 'react-router-dom';
import { router } from './routers/router';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '@styles/index_style.css';
import { AuthProvider } from "./features/auths/contexts/auth_context";

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
       <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </ErrorBoundary>
  </React.StrictMode>
);
