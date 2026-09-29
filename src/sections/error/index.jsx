import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import { RouterLink } from 'src/routes/components';

export function View403() {
  return (
    <Container sx={{ textAlign: 'center', py: 12 }}>
      <Stack spacing={2} alignItems="center">
        <Typography variant="h3">403 Forbidden</Typography>
        <Typography sx={{ color: 'text.secondary', maxWidth: 480 }}>
          You do not have permission to access this page. Please contact your administrator if you believe this is an error.
        </Typography>
        <Button component={RouterLink} href="/" size="large" variant="contained">
          Go to Home
        </Button>
      </Stack>
    </Container>
  );
}

export function NotFoundView() {
  return (
    <Container sx={{ textAlign: 'center', py: 12 }}>
      <Stack spacing={2} alignItems="center">
        <Typography variant="h3">404 Page Not Found</Typography>
        <Typography sx={{ color: 'text.secondary', maxWidth: 480 }}>
          Sorry, we could not find the page you are looking for. Perhaps you have mistyped the URL?
        </Typography>
        <Button component={RouterLink} href="/" size="large" variant="contained">
          Go to Home
        </Button>
      </Stack>
    </Container>
  );
}

export function View500() {
  return (
    <Container sx={{ textAlign: 'center', py: 12 }}>
      <Stack spacing={2} alignItems="center">
        <Typography variant="h3">500 Internal Server Error</Typography>
        <Typography sx={{ color: 'text.secondary', maxWidth: 480 }}>
          There was an error, please try again later.
        </Typography>
        <Button component={RouterLink} href="/" size="large" variant="contained">
          Go to Home
        </Button>
      </Stack>
    </Container>
  );
}
