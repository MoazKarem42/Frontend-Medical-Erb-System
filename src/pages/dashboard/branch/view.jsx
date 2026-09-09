import i18next from 'i18next';
import { Helmet } from 'react-helmet-async';
import { LoadingScreen } from 'src/components/loading-screen';

import { useParams } from 'src/routes/hooks';

import BranchesView from 'src/sections/branch/branches-view';
import { useGetBranchById } from 'src/services/branch/queries';

// ----------------------------------------------------------------------

export default function BranchViewPage() {
  const params = useParams();

  const { id } = params;

  const { isLoading, data: branchData } = useGetBranchById(i18next.language, id, true);

  return (
    <>
      <Helmet>
        <title> Dashboard: Branch Details</title>
      </Helmet>
      {isLoading ? <LoadingScreen /> : <BranchesView branchData={branchData?.data || branchData} />}
    </>
  );
}
