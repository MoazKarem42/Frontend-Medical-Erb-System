import { Icon } from '@iconify/react';
import { useMemo } from 'react';

import { paths } from 'src/routes/paths';

import { useTranslate } from 'src/locales';

import { useAuthContext } from 'src/auth/hooks';
import { usePermission } from 'src/hooks/use-permission';
import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const icon = (name) => (
  <SvgColor src={`/assets/icons/navbar/${name}.svg`} sx={{ width: 1, height: 1 }} />
  // OR
  // <Iconify icon="fluent:mail-24-filled" />
  // https://icon-sets.iconify.design/solar/
  // https://www.streamlinehq.com/icons
);

const iconName = (name) => <Icon icon={name} style={{ width: 16, height: 16 }} />;

const ICONS = {
  // Original icons
  job: icon('ic_job'),
  blog: icon('ic_blog'),
  chat: icon('ic_chat'),
  mail: icon('ic_mail'),
  user: icon('ic_user'),
  file: icon('ic_file'),
  lock: icon('ic_lock'),
  tour: icon('ic_tour'),
  order: icon('ic_order'),
  label: icon('ic_label'),
  blank: icon('ic_blank'),
  kanban: icon('ic_kanban'),
  folder: icon('ic_folder'),
  banking: icon('ic_banking'),
  booking: icon('ic_booking'),
  invoice: icon('ic_invoice'),
  product: icon('ic_product'),
  calendar: icon('ic_calendar'),
  disabled: icon('ic_disabled'),
  external: icon('ic_external'),
  menuItem: icon('ic_menu_item'),
  analytics: icon('ic_analytics'),
  dashboard: icon('ic_dashboard'),
  setting: icon('ic_setting'),
  option: icon('ph:option-fill'),
  stock: icon('healthicons:stock-out'),

  applications: iconName('proicons:apps-add'),

  // Dark mode
  darkMode: iconName('material-symbols:dark-mode'),

  // Main Menu icons
  home: iconName('si:dashboard-line'),
  clinics: iconName('solar:hospital-outline'),
  doctors: iconName('healthicons:doctor-outline'),
  patients: iconName('solar:users-group-rounded-outline'),
  users: iconName('teenyicons:users-outline'),
  groups: iconName('ph:users-three'),
  appointments: iconName('ri:todo-line'),
  prescriptions: iconName('healthicons:rx-outline'),
  medicalRecords: iconName('solar:clipboard-text-outline'),
  reminders: iconName('solar:bell-bing-outline'),
  services: iconName('solar:medical-kit-outline'),
  invoices: iconName('solar:bill-list-outline'),
  payments: iconName('solar:card-2-outline'),
  expenses: iconName('solar:wallet-money-outline'),
  assignees: iconName('clarity:assign-user-line'),
  branches: iconName('fluent:branch-16-regular'),

  leads: iconName('icon-park-outline:appointment'),
  customers: iconName('tabler:users'),
  communication: iconName('bx:chat'),
  todoList: iconName('mingcute:to-do-line'),
  campaigns: iconName('material-symbols-light:campaign-outline'),
  activities: iconName('nrk:live-activity'),
  reports: iconName('streamline-plump:file-report-remix'),
  aiAgents: iconName('mingcute:ai-line'),
  leadsScraper: iconName('ri:book-ai-line'),
  settings: iconName('tdesign:setting'),

  // Active icons
  homeActive: iconName('si:dashboard-fill'),
  clinicsActive: iconName('solar:hospital-bold'),
  doctorsActive: iconName('healthicons:doctor'),
  patientsActive: iconName('solar:users-group-rounded-bold'),
  usersActive: iconName('teenyicons:users-solid'),
  groupsActive: iconName('ph:users-three-fill'),
  appointmentsActive: iconName('ri:todo-fill'),
  prescriptionsActive: iconName('healthicons:rx'),
  medicalRecordsActive: iconName('solar:clipboard-medical-bold'),
  remindersActive: iconName('solar:bell-bing-bold'),
  servicesActive: iconName('solar:medical-kit-bold'),
  invoicesActive: iconName('solar:bill-list-bold'),
  paymentsActive: iconName('solar:card-2-bold'),
  expensesActive: iconName('solar:wallet-money-bold'),
  leadsActive: iconName('icon-park-solid:appointment'),
  customersActive: iconName('tabler:users-group'),
  branchesActive: iconName('fluent:branch-16-filled'),

  assigneesActive: iconName('clarity:assign-user-solid'),
  communicationActive: iconName('bxs:chat'),
  todoListActive: iconName('mingcute:to-do-fill'),
  campaignsActive: iconName('material-symbols-light:campaign'),
  activitiesActive: iconName('nrk:live-activity-active'),
  reportsActive: iconName('streamline-plump:file-report-solid'),
  aiAgentsActive: iconName('mingcute:ai-fill'),
  leadsScraperActive: iconName('ri:book-ai-fill'),
  settingsActive: iconName('tdesign:setting-filled'),
  knowledgeBank: iconName('tdesign:data-base'),

  adsManagement: iconName('carbon:ibm-federated-api-management'),
  adsManagementActive: iconName('carbon:ibm-federated-api-management'),

  contentPublish: iconName('mdi:publish'),
  contentPublishActive: iconName('mdi:publish'),

  accounting: iconName('material-symbols-light:finance-mode-rounded'),
  accountingActive: iconName('material-symbols:finance-mode-rounded'),
};

// ----------------------------------------------------------------------

export function useNavData() {
  const { t } = useTranslate();
  const { user } = useAuthContext();

  const userRole = user?.data?.role
    ? String(user?.data?.role).toLowerCase()
    : user?.role
    ? String(user?.role).toLowerCase()
    : '';
  const isSuperAdmin = userRole === 'superadmin';

  const { haveAccess: haveAccessUsers } = usePermission('users');
  const { haveAccess: haveAccessClinics } = usePermission('clinics');
  const { haveAccess: haveAccessBranches } = usePermission('branches');
  const { haveAccess: haveAccessDoctors } = usePermission('doctors');
  const { haveAccess: haveAccessPatients } = usePermission('patients');
  const { haveAccess: haveAccessAppointments } = usePermission('appointments');
  const { haveAccess: haveAccessPrescriptions } = usePermission('prescriptions');
  const { haveAccess: haveAccessMedicalRecords } = usePermission('medicalRecords');
  const { haveAccess: haveAccessReminders } = usePermission('reminders');
  const { haveAccess: haveAccessServices } = usePermission('services');
  const { haveAccess: haveAccessInvoices } = usePermission('invoices');
  const { haveAccess: haveAccessPayments } = usePermission('payments');
  const { haveAccess: haveAccessExpenses } = usePermission('expenses');

  const clinicSettings = useMemo(
    () => ({
      title: t('navigation.clinic_settings') || 'Clinic Settings',
      path: paths.dashboard.clinics.settings,
      icon: ICONS.settings,
      iconActive: ICONS.settingsActive,
    }),
    [t]
  );

  const clinicsList = useMemo(
    () => ({
      title: t('navigation.clinics'),
      path: paths.dashboard.clinics.root,
      icon: ICONS.clinics,
      iconActive: ICONS.clinicsActive,
    }),
    [t]
  );

  const branchesList = useMemo(
    () => ({
      title: t('navigation.branches'),
      path: paths.dashboard.branches.root,
      icon: ICONS.branches,
      iconActive: ICONS.branchesActive,
    }),
    [t]
  );

  const doctorsList = useMemo(
    () => ({
      title: t('navigation.doctors'),
      path: paths.dashboard.doctors.root,
      icon: ICONS.doctors,
      iconActive: ICONS.doctorsActive,
    }),
    [t]
  );

  const patientsList = useMemo(
    () => ({
      title: t('navigation.patients'),
      path: paths.dashboard.patients.root,
      icon: ICONS.patients,
      iconActive: ICONS.patientsActive,
    }),
    [t]
  );

  const appointmentsList = useMemo(
    () => ({
      title: t('navigation.appointments'),
      path: paths.dashboard.appointments.root,
      icon: ICONS.appointments,
      iconActive: ICONS.appointmentsActive,
    }),
    [t]
  );

  const prescriptionsList = useMemo(
    () => ({
      title: t('navigation.prescriptions'),
      path: paths.dashboard.prescriptions.root,
      icon: ICONS.prescriptions,
      iconActive: ICONS.prescriptionsActive,
    }),
    [t]
  );

  const medicalRecordsList = useMemo(
    () => ({
      title: t('navigation.medical_records'),
      path: paths.dashboard.medicalRecords.root,
      icon: ICONS.medicalRecords,
      iconActive: ICONS.medicalRecordsActive,
    }),
    [t]
  );

  const remindersList = useMemo(
    () => ({
      title: t('navigation.reminders') || 'Reminders & Follow-ups',
      path: paths.dashboard.reminders.root,
      icon: ICONS.reminders,
      iconActive: ICONS.remindersActive,
    }),
    [t]
  );

  const servicesList = useMemo(
    () => ({
      title: t('navigation.services'),
      path: paths.dashboard.services.root,
      icon: ICONS.services,
      iconActive: ICONS.servicesActive,
    }),
    [t]
  );

  const invoicesList = useMemo(
    () => ({
      title: t('navigation.invoices'),
      path: paths.dashboard.invoices.root,
      icon: ICONS.invoices,
      iconActive: ICONS.invoicesActive,
    }),
    [t]
  );

  const paymentsList = useMemo(
    () => ({
      title: t('navigation.payments'),
      path: paths.dashboard.payments.root,
      icon: ICONS.payments,
      iconActive: ICONS.paymentsActive,
    }),
    [t]
  );

  const expensesList = useMemo(
    () => ({
      title: t('navigation.expenses'),
      path: paths.dashboard.expenses.root,
      icon: ICONS.expenses,
      iconActive: ICONS.expensesActive,
    }),
    [t]
  );

  const usersList = useMemo(
    () => ({
      title: t('navigation.users'),
      path: paths.dashboard.users.root,
      icon: ICONS.users,
      iconActive: ICONS.usersActive,
    }),
    [t]
  );

  const data = useMemo(
    () => [
      {
        subheader: t('mainMenu'),
        items: [
          {
            title: t('navigation.homeDashboard') || t('navigation.dashboard'),
            path: paths.dashboard.root,
            icon: ICONS.home,
            iconActive: ICONS.homeActive,
          },
          ...(haveAccessUsers('view') && usersList ? [usersList] : []),
          ...(isSuperAdmin && clinicsList ? [clinicsList] : []),
          ...(!isSuperAdmin && (userRole === 'admin' || haveAccessClinics('viewSettings')) && clinicSettings ? [clinicSettings] : []),
          ...(haveAccessBranches('view') && branchesList ? [branchesList] : []),
          ...(haveAccessDoctors('view') && doctorsList ? [doctorsList] : []),
          ...(haveAccessPatients('view') && patientsList ? [patientsList] : []),
          ...(haveAccessAppointments('view') && appointmentsList ? [appointmentsList] : []),
          ...(haveAccessPrescriptions('view') && prescriptionsList ? [prescriptionsList] : []),
          ...(haveAccessMedicalRecords('view') && medicalRecordsList ? [medicalRecordsList] : []),
          ...(haveAccessReminders('view') && remindersList ? [remindersList] : []),
          ...(haveAccessServices('view') && servicesList ? [servicesList] : []),
          ...(haveAccessInvoices('view') && invoicesList ? [invoicesList] : []),
          ...(haveAccessPayments('view') && paymentsList ? [paymentsList] : []),
          ...(haveAccessExpenses('view') && expensesList ? [expensesList] : []),
        ],
      },
    ],
    [
      t,
      isSuperAdmin,
      userRole,
      haveAccessUsers,
      haveAccessClinics,
      haveAccessBranches,
      haveAccessDoctors,
      haveAccessPatients,
      haveAccessAppointments,
      haveAccessPrescriptions,
      haveAccessMedicalRecords,
      haveAccessReminders,
      haveAccessServices,
      haveAccessInvoices,
      haveAccessPayments,
      haveAccessExpenses,
      clinicSettings,
      clinicsList,
      branchesList,
      doctorsList,
      patientsList,
      appointmentsList,
      prescriptionsList,
      medicalRecordsList,
      remindersList,
      servicesList,
      invoicesList,
      paymentsList,
      expensesList,
      usersList,
    ]
  );

  return data;
}
