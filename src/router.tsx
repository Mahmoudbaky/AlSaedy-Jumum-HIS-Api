import { createBrowserRouter } from 'react-router-dom';
import { CatalogPage } from './pages/CatalogPage';
import { EndpointDetailPage } from './pages/EndpointDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { BusinessLoginPage } from './pages/portal/BusinessLoginPage';
import { BusinessSignupPage } from './pages/portal/BusinessSignupPage';
import { BusinessForgotPasswordPage } from './pages/portal/BusinessForgotPasswordPage';
import { PortalDashboardPage } from './pages/portal/PortalDashboardPage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminForgotPasswordPage } from './pages/admin/AdminForgotPasswordPage';
import { AdminBusinessesPage } from './pages/admin/AdminBusinessesPage';
import { AdminBusinessDetailPage } from './pages/admin/AdminBusinessDetailPage';
import { RequireBusinessAuth } from './components/auth/RequireBusinessAuth';
import { RequireAdminAuth } from './components/auth/RequireAdminAuth';

export const router = createBrowserRouter([
  { path: '/', element: <CatalogPage /> },
  { path: '/reference/:endpointId', element: <EndpointDetailPage /> },

  { path: '/portal/login', element: <BusinessLoginPage /> },
  { path: '/portal/signup', element: <BusinessSignupPage /> },
  { path: '/portal/forgot-password', element: <BusinessForgotPasswordPage /> },
  {
    path: '/portal',
    element: (
      <RequireBusinessAuth>
        <PortalDashboardPage />
      </RequireBusinessAuth>
    ),
  },

  { path: '/admin/login', element: <AdminLoginPage /> },
  { path: '/admin/forgot-password', element: <AdminForgotPasswordPage /> },
  {
    path: '/admin',
    element: (
      <RequireAdminAuth>
        <AdminBusinessesPage />
      </RequireAdminAuth>
    ),
  },
  {
    path: '/admin/businesses/:id',
    element: (
      <RequireAdminAuth>
        <AdminBusinessDetailPage />
      </RequireAdminAuth>
    ),
  },

  { path: '*', element: <NotFoundPage /> },
]);
