import { Helmet } from 'react-helmet-async';

import AppointmentsView from 'src/sections/appointments/appointments-view';

// ----------------------------------------------------------------------

export default function AppointmentsListPage() {
  return (
    <>
      <Helmet>
        <title> Dashboard: Appointments List</title>
      </Helmet>

      <AppointmentsView />
    </>
  );
}
