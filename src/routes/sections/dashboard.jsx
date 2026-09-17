import { lazy, Suspense } from 'react';
import { Outlet } from 'react-router-dom';

import { AuthGuard } from 'src/auth/guard';
import PrivateRoute from 'src/components/private-route';
import DashboardLayout from 'src/layouts/dashboard';

import { LoadingScreen } from 'src/components/loading-screen';

// ----------------------------------------------------------------------

const HomeDashboardPage = lazy(() => import('src/pages/dashboard/home-dashboard/list'));
const UserListPage = lazy(() => import('src/pages/dashboard/user/list'));
const ClinicListPage = lazy(() => import('src/pages/dashboard/clinic/list'));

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
            element: (
              <PrivateRoute feature="clinics" action="view">
                <ClinicListPage />
              </PrivateRoute>
            ),
            index: true,
          },
        ],
      },
      {
        path: 'branches',
        children: [
          {
            element: (
              <PrivateRoute feature="financesAndManagement" action="manageBranches">
                <BranchListPage />
              </PrivateRoute>
            ),
            index: true,
          },
        ],
      },
      {
        path: 'doctors',
        children: [
          {
            element: (
              <PrivateRoute feature="financesAndManagement" action="manageDoctors">
                <DoctorListPage />
              </PrivateRoute>
            ),
            index: true,
          },
          {
            path: ':id',
            element: (
              <PrivateRoute feature="financesAndManagement" action="manageDoctors">
                <DoctorViewPage />
              </PrivateRoute>
            ),
          },
        ],
      },
      {
        path: 'patients',
        children: [
          {
            element: (
              <PrivateRoute feature="patientsAndReferences" action="viewPatients">
                <PatientListPage />
              </PrivateRoute>
            ),
            index: true,
          },
          {
            path: ':id',
            element: (
              <PrivateRoute feature="patientsAndReferences" action="viewPatients">
                <PatientViewPage />
              </PrivateRoute>
            ),
          },
        ],
      },
      {
        path: 'appointments',
        children: [
          {
            element: (
              <PrivateRoute feature="appointments" action="view">
                <AppointmentListPage />
              </PrivateRoute>
            ),
            index: true,
          },
          {
            path: ':id',
            element: (
              <PrivateRoute feature="appointments" action="viewDetails">
                <AppointmentViewPage />
              </PrivateRoute>
            ),
          },
        ],
      },
      {
        path: 'prescriptions',
        children: [
          {
            element: (
              <PrivateRoute feature="prescriptions" action="view">
                <PrescriptionListPage />
              </PrivateRoute>
            ),
            index: true,
          },
          {
            path: ':id',
            element: (
              <PrivateRoute feature="prescriptions" action="viewDetails">
                <PrescriptionViewPage />
              </PrivateRoute>
            ),
          },
        ],
      },
      {
        path: 'medical-records',
        children: [
          {
            element: (
              <PrivateRoute feature="medicalRecords" action="view">
                <MedicalRecordListPage />
              </PrivateRoute>
            ),
            index: true,
          },
          {
            path: ':id',
            element: (
              <PrivateRoute feature="medicalRecords" action="viewDetails">
                <MedicalRecordViewPage />
              </PrivateRoute>
            ),
          },
        ],
      },
      {
        path: 'reminders',
        children: [
          {
            element: (
              <PrivateRoute feature="reminders" action="view">
                <ReminderListPage />
              </PrivateRoute>
            ),
            index: true,
          },
          {
            path: 'due',
            element: (
              <PrivateRoute feature="reminders" action="viewDue">
                <ReminderDuePage />
              </PrivateRoute>
            ),
          },
        ],
      },
      {
        path: 'services',
        children: [
          {
            element: (
              <PrivateRoute feature="financesAndManagement" action="manageServices">
                <ServiceListPage />
              </PrivateRoute>
            ),
            index: true,
          },
          {
            path: ':id',
            element: (
              <PrivateRoute feature="financesAndManagement" action="manageServices">
                <ServiceViewPage />
              </PrivateRoute>
            ),
          },
        ],
      },
      {
        path: 'invoices',
        children: [
          {
            element: (
              <PrivateRoute feature="financesAndManagement" action="manageInvoices">
                <InvoiceListPage />
              </PrivateRoute>
            ),
            index: true,
          },
          {
            path: ':id',
            element: (
              <PrivateRoute feature="financesAndManagement" action="manageInvoices">
                <InvoiceViewPage />
              </PrivateRoute>
            ),
          },
        ],
      },
      {
        path: 'payments',
        children: [
          {
            element: (
              <PrivateRoute feature="financesAndManagement" action="managePayments">
                <PaymentListPage />
              </PrivateRoute>
            ),
            index: true,
          },
          {
            path: ':id',
            element: (
              <PrivateRoute feature="financesAndManagement" action="managePayments">
                <PaymentViewPage />
              </PrivateRoute>
            ),
          },
        ],
      },
      {
        path: 'expenses',
        children: [
          {
            element: (
              <PrivateRoute feature="financesAndManagement" action="manageExpenses">
                <ExpenseListPage />
              </PrivateRoute>
            ),
            index: true,
          },
          {
            path: ':id',
            element: (
              <PrivateRoute feature="financesAndManagement" action="manageExpenses">
                <ExpenseViewPage />
              </PrivateRoute>
            ),
          },
        ],
      },
      {
        path: 'users',
        children: [
          {
            element: (
              <PrivateRoute feature="users" action="view">
                <UserListPage />
              </PrivateRoute>
            ),
            index: true,
          },
        ],
      },
    ],
  },
];
