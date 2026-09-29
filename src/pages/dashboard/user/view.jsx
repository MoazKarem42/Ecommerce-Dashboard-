import { Helmet } from 'react-helmet-async';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

import { useParams } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';
import { paths } from 'src/routes/paths';
import { LoadingScreen } from 'src/components/loading-screen';
import { useGetUserById } from 'src/services/user/queries';
import UserDetailView from 'src/sections/user/user-detail-view';

// ----------------------------------------------------------------------

export default function UserViewPage() {
  const { id } = useParams();
  const { data: userResponse, isLoading, error } = useGetUserById(id);

  const userData = userResponse?.data || userResponse;

  return (
    <>
      <Helmet>
        <title> Dashboard: User Details</title>
      </Helmet>

      {isLoading ? (
        <LoadingScreen />
      ) : error || !userData ? (
        <Container sx={{ py: 10, textAlign: 'center' }}>
          <Stack spacing={2} alignItems="center">
            <Typography variant="h4">User Not Found</Typography>
            <Typography color="text.secondary">
              The user with ID &quot;{id}&quot; could not be found or was deleted.
            </Typography>
            <Button
              component={RouterLink}
              href={paths.dashboard.users.root}
              variant="contained"
            >
              Back to Users
            </Button>
          </Stack>
        </Container>
      ) : (
        <UserDetailView user={userData} />
      )}
    </>
  );
}
