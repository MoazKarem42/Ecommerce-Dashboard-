import { Helmet } from 'react-helmet-async';
import ProfileView from 'src/sections/user/profile-view';

// ----------------------------------------------------------------------

export default function UserProfilePage() {
  return (
    <>
      <Helmet>
        <title> My Profile </title>
      </Helmet>

      <ProfileView />
    </>
  );
}
