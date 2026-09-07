import i18next from 'i18next';
import { Helmet } from 'react-helmet-async';
import { LoadingScreen } from 'src/components/loading-screen';

import { useParams } from 'src/routes/hooks';

import UserView from 'src/sections/user/users-view';
import { useGetGuestProfile, useGetUserTournaments } from 'src/services/friends/queries';


// ----------------------------------------------------------------------

export default function UserViewPage() {
  const params = useParams();

  const { id } = params;


  const { isLoading, data: userData } = useGetGuestProfile(i18next.language, id, true);


  return (
    <>
      <Helmet>
        <title> Dashboard: User Edit</title>
      </Helmet>
      {isLoading ? <LoadingScreen /> : <UserView userData={userData?.user_data}  />}

    </>
  );
}
