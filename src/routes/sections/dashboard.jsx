import { lazy, Suspense } from 'react';
import { Outlet } from 'react-router-dom';

import { AuthGuard } from 'src/auth/guard';
import DashboardLayout from 'src/layouts/dashboard';
import { LoadingScreen } from 'src/components/loading-screen';

// ----------------------------------------------------------------------

const HomeDashboardPage = lazy(() => import('src/pages/dashboard/home-dashboard/list'));
const UserListPage = lazy(() => import('src/pages/dashboard/user/list'));
const UserViewPage = lazy(() => import('src/pages/dashboard/user/view'));
const UserProfilePage = lazy(() => import('src/pages/dashboard/user/profile'));

// ----------------------------------------------------------------------

export const dashboardRoutes = [
  {
    path: '/',
    element: (
      <AuthGuard>
        <DashboardLayout>
          <Suspense fallback={<LoadingScreen />}>
            <Outlet />
          </Suspense>
        </DashboardLayout>
      </AuthGuard>
    ),
    children: [
      {
        element: <HomeDashboardPage />,
        index: true,
      },
      {
        path: 'users',
        children: [
          {
            element: <UserListPage />,
            index: true,
          },
          {
            path: ':id',
            element: <UserViewPage />,
          },
        ],
      },
      {
        path: 'profile',
        element: <UserProfilePage />,
      },
    ],
  },
];
