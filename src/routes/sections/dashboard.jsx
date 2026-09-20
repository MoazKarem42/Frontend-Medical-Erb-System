import { lazy, Suspense } from 'react';
import { Outlet, Navigate } from 'react-router-dom';

import { AuthGuard } from 'src/auth/guard';
import PrivateRoute from 'src/components/private-route';
import DashboardLayout from 'src/layouts/dashboard';

import { LoadingScreen } from 'src/components/loading-screen';

// ----------------------------------------------------------------------

const HomeDashboardPage = lazy(() => import('src/pages/dashboard/home-dashboard/list'));
const UserListPage = lazy(() => import('src/pages/dashboard/user/list'));
const ClinicListPage = lazy(() => import('src/pages/dashboard/clinic/list'));
const ClinicSettingsPage = lazy(() => import('src/pages/dashboard/clinic/settings'));

const BranchListPage = lazy(() => import('src/pages/dashboard/branch/list'));
const DoctorListPage = lazy(() => import('src/pages/dashboard/doctor/list'));

const DoctorViewPage = lazy(() => import('src/pages/dashboard/doctor/view'));
const PatientListPage = lazy(() => import('src/pages/dashboard/patient/list'));

const PatientViewPage = lazy(() => import('src/pages/dashboard/patient/view'));
const AppointmentListPage = lazy(() => import('src/pages/dashboard/appointment/list'));

const AppointmentViewPage = lazy(() => import('src/pages/dashboard/appointment/view'));
const PrescriptionListPage = lazy(() => import('src/pages/dashboard/prescription/list'));

const PrescriptionViewPage = lazy(() => import('src/pages/dashboard/prescription/view'));
const MedicalRecordListPage = lazy(() => import('src/pages/dashboard/medical-record/list'));
const MedicalRecordViewPage = lazy(() => import('src/pages/dashboard/medical-record/view'));

const ReminderListPage = lazy(() => import('src/pages/dashboard/reminder/list'));

const ReminderDuePage = lazy(() => import('src/pages/dashboard/reminder/due'));
const ServiceListPage = lazy(() => import('src/pages/dashboard/service/list'));

const ServiceViewPage = lazy(() => import('src/pages/dashboard/service/view'));
const InvoiceListPage = lazy(() => import('src/pages/dashboard/invoice/list'));
const InvoiceViewPage = lazy(() => import('src/pages/dashboard/invoice/view'));

const PaymentListPage = lazy(() => import('src/pages/dashboard/payment/list'));
const PaymentViewPage = lazy(() => import('src/pages/dashboard/payment/view'));

const ExpenseListPage = lazy(() => import('src/pages/dashboard/expense/list'));
const ExpenseViewPage = lazy(() => import('src/pages/dashboard/expense/view'));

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
        path: 'clinics',
        children: [
          {
            element: <ClinicListPage />,
            index: true,
          },
          {
            path: 'settings',
            element: <ClinicSettingsPage />,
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
          {
            path: ':id',
            element: <DoctorViewPage />,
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
          {
            path: ':id',
            element: <PatientViewPage />,
          },
        ],
      },
      {
        path: 'appointments',
        children: [
          {
            element: <AppointmentListPage />,
            index: true,
          },
          {
            path: ':id',
            element: <AppointmentViewPage />,
          },
        ],
      },
      {
        path: 'prescriptions',
        children: [
          {
            element: <PrescriptionListPage />,
            index: true,
          },
          {
            path: ':id',
            element: <PrescriptionViewPage />,
          },
        ],
      },
      {
        path: 'medical-records',
        children: [
          {
            element: <MedicalRecordListPage />,
            index: true,
          },
          {
            path: ':id',
            element: <MedicalRecordViewPage />,
          },
        ],
      },
      {
        path: 'reminders',
        children: [
          {
            element: <ReminderListPage />,
            index: true,
          },
          {
            path: 'due',
            element: <ReminderDuePage />,
          },
        ],
      },
      {
        path: 'services',
        children: [
          {
            element: <ServiceListPage />,
            index: true,
          },
          {
            path: ':id',
            element: <ServiceViewPage />,
          },
        ],
      },
      {
        path: 'invoices',
        children: [
          {
            element: <InvoiceListPage />,
            index: true,
          },
          {
            path: ':id',
            element: <InvoiceViewPage />,
          },
        ],
      },
      {
        path: 'payments',
        children: [
          {
            element: <PaymentListPage />,
            index: true,
          },
          {
            path: ':id',
            element: <PaymentViewPage />,
          },
        ],
      },
      {
        path: 'expenses',
        children: [
          {
            element: <ExpenseListPage />,
            index: true,
          },
          {
            path: ':id',
            element: <ExpenseViewPage />,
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
