import { Helmet } from 'react-helmet-async';
import { useParams } from 'react-router';
import BranchDetailsView from '@/sections/branches/branch-details/view';

const BranchDetailsPage = () => {
  const params = useParams();

  const { id } = params;

  return (
    <>
      <Helmet>
        <title> Dashboard: Branch Details</title>
      </Helmet>

      <BranchDetailsView {...{ id }} />
    </>
  );
};

export default BranchDetailsPage;
