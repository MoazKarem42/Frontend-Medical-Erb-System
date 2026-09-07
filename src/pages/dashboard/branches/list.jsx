import { Helmet } from 'react-helmet-async';

import BranchesView from '@/sections/branches/branches-view';

// ----------------------------------------------------------------------

export default function BranchesListPage() {
  return (
    <>
      <Helmet>
        <title> Dashboard: Branches List</title>
      </Helmet>

      <BranchesView />
    </>
  );
}
