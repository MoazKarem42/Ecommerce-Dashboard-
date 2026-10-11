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
const BrandListPage = lazy(() => import('src/pages/dashboard/brand/list'));
const CategoryListPage = lazy(() => import('src/pages/dashboard/category/list'));
const ProductListPage = lazy(() => import('src/pages/dashboard/product/list'));
const OrderListPage = lazy(() => import('src/pages/dashboard/order/list'));
const CouponListPage = lazy(() => import('src/pages/dashboard/coupon/list'));
const AboutListPage = lazy(() => import('src/pages/dashboard/about/list'));
const ContactListPage = lazy(() => import('src/pages/dashboard/contact/list'));
const SettingsPage = lazy(() => import('src/pages/dashboard/settings/view'));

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
        path: 'categories',
        element: <CategoryListPage />,
      },
      {
        path: 'brands',
        element: <BrandListPage />,
      },
      {
        path: 'products',
        element: <ProductListPage />,
      },
      {
        path: 'orders',
        element: <OrderListPage />,
      },
      {
        path: 'coupons',
        children: [
          {
            element: <CouponListPage />,
            index: true,
          },
          {
            path: ':id',
            element: <CouponListPage />,
          },
        ],
      },
      {
        path: 'about',
        element: <AboutListPage />,
      },
      {
        path: 'contact',
        element: <ContactListPage />,
      },
      {
        path: 'contacts',
        element: <ContactListPage />,
      },
      {
        path: 'settings',
        element: <SettingsPage />,
      },
      {
        path: 'setting',
        element: <SettingsPage />,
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
