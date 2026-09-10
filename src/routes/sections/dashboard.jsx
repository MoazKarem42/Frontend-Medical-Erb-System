import { Children, lazy, Suspense } from 'react';
import { Outlet } from 'react-router-dom';

import { AuthGuard } from 'src/auth/guard';
import DashboardLayout from 'src/layouts/dashboard';

import PrivateRoute from '@/components/private-route';
import { LoadingScreen } from 'src/components/loading-screen';

// ----------------------------------------------------------------------

const UserListPage = lazy(() => import('src/pages/dashboard/user/list'));
const ClinicListPage = lazy(() => import('src/pages/dashboard/clinic/list'));
const BranchListPage = lazy(() => import('src/pages/dashboard/branch/list'));
const DoctorListPage = lazy(() => import('src/pages/dashboard/doctor/list'));
const PatientListPage = lazy(() => import('src/pages/dashboard/patient/list'));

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
        path: 'clinics',
        children: [
          {
            element: <ClinicListPage />,
            index: true,
          },
        ],
      },
      {
        path: 'branches',
        children: [
          {
            element: <BranchListPage />,
            index: true,
          },
        ],
      },
      {
        path: 'doctors',
        children: [
          {
            element: <DoctorListPage />,
            index: true,
          },
        ],
      },
      {
        path: 'patients',
        children: [
          {
            element: <PatientListPage />,
            index: true,
          },
        ],
      },
      {
        path: 'users',
        children: [
          {
            element: (
             
                <UserListPage />
             
            ),
            index: true,
          },
        ],
      },
    ],
  },
];
