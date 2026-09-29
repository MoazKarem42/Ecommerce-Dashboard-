import { Helmet } from 'react-helmet-async';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import { RouterLink } from 'src/routes/components';
import { paths } from 'src/routes/paths';

import Iconify from 'src/components/iconify';
import { useSettingsContext } from 'src/components/settings';
import { useAuthContext } from 'src/auth/hooks';
import { useGetAllUsers } from 'src/services/user/queries';

// ----------------------------------------------------------------------

export default function HomeDashboardPage() {
  const settings = useSettingsContext();
  const { user } = useAuthContext();
  const { data: usersResponse, isLoading } = useGetAllUsers({ page: 1, limit: 5 });

  const totalUsers = usersResponse?.pagination?.count || 0;
  const usersList = Array.isArray(usersResponse?.data) ? usersResponse.data : [];
  const activeUsersCount = usersList.filter((u) => u.active !== false).length;
  const adminCount = usersList.filter((u) => u.role === 'admin' || u.role === 'manager').length;

  return (
    <>
      <Helmet>
        <title> Dashboard | Overview </title>
      </Helmet>

      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <Stack spacing={4}>
          {/* Welcome Hero Banner */}
          <Card
            sx={{
              p: { xs: 3, md: 5 },
              borderRadius: 2,
              background: (theme) =>
                `linear-gradient(135deg, ${theme.palette.primary.darker || '#003B32'} 0%, ${
                  theme.palette.primary.main
                } 100%)`,
              color: 'common.white',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <Stack spacing={2} sx={{ maxWidth: 580 }}>
              <Typography variant="h3" fontWeight={700}>
                Welcome back, {user?.name || 'Administrator'}! 👋
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9 }}>
                Here is your User Management & Auth dashboard. View, edit, manage user roles, and configure self-service account settings seamlessly.
              </Typography>
              <Stack direction="row" spacing={2} sx={{ pt: 1 }}>
                <Button
                  component={RouterLink}
                  href={paths.dashboard.users.root}
                  variant="contained"
                  color="inherit"
                  sx={{ color: 'primary.darker', bgcolor: 'common.white', fontWeight: 600 }}
                  startIcon={<Iconify icon="solar:users-group-rounded-bold" />}
                >
                  Manage Users
                </Button>
                <Button
                  component={RouterLink}
                  href={paths.dashboard.profile}
                  variant="outlined"
                  sx={{ color: 'common.white', borderColor: 'rgba(255,255,255,0.6)' }}
                  startIcon={<Iconify icon="solar:user-bold" />}
                >
                  My Profile
                </Button>
              </Stack>
            </Stack>
          </Card>

          {/* Quick Metrics */}
          <Grid container spacing={3}>
            <Grid item xs={12} sm={4}>
              <Card sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: 2,
                    bgcolor: 'primary.lighter',
                    color: 'primary.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Iconify icon="solar:users-group-two-rounded-bold" width={32} />
                </Box>
                <Box>
                  <Typography variant="h4" fontWeight={700}>
                    {isLoading ? <CircularProgress size={20} /> : totalUsers}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Registered Users
                  </Typography>
                </Box>
              </Card>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Card sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: 2,
                    bgcolor: 'success.lighter',
                    color: 'success.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Iconify icon="solar:user-check-rounded-bold" width={32} />
                </Box>
                <Box>
                  <Typography variant="h4" fontWeight={700}>
                    {isLoading ? <CircularProgress size={20} /> : activeUsersCount}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active Accounts (page 1)
                  </Typography>
                </Box>
              </Card>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Card sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: 2,
                    bgcolor: 'info.lighter',
                    color: 'info.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Iconify icon="solar:shield-user-bold" width={32} />
                </Box>
                <Box>
                  <Typography variant="h4" fontWeight={700}>
                    {isLoading ? <CircularProgress size={20} /> : adminCount}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Admins / Managers (page 1)
                  </Typography>
                </Box>
              </Card>
            </Grid>
          </Grid>

          {/* Recent Users Card */}
          <Card sx={{ p: 3 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
              <Typography variant="h6">Recent Users</Typography>
              <Button
                component={RouterLink}
                href={paths.dashboard.users.root}
                size="small"
                endIcon={<Iconify icon="eva:arrow-ios-forward-fill" />}
              >
                View All Users
              </Button>
            </Stack>

            {isLoading ? (
              <Box sx={{ py: 4, display: 'flex', justifyContent: 'center' }}>
                <CircularProgress />
              </Box>
            ) : usersList.length === 0 ? (
              <Typography color="text.secondary" sx={{ py: 2 }}>
                No users found.
              </Typography>
            ) : (
              <Stack spacing={2}>
                {usersList.slice(0, 5).map((item) => (
                  <Stack
                    key={item._id}
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{
                      p: 1.5,
                      borderRadius: 1.5,
                      bgcolor: 'background.neutral',
                      '&:hover': { bgcolor: 'action.hover' },
                    }}
                  >
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar
                        src={item.profileImg || undefined}
                        alt={item.name}
                        sx={{ bgcolor: 'primary.lighter', color: 'primary.main', fontWeight: 600 }}
                      >
                        {item.name ? item.name.charAt(0).toUpperCase() : 'U'}
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle2">{item.name || '—'}</Typography>
                        <Typography variant="caption" color="text.secondary">
                          {item.email}
                        </Typography>
                      </Box>
                    </Stack>

                    <Stack direction="row" spacing={1} alignItems="center">
                      <Chip
                        label={item.role || 'user'}
                        size="small"
                        color={item.role === 'admin' ? 'primary' : item.role === 'manager' ? 'secondary' : 'default'}
                        sx={{ textTransform: 'capitalize' }}
                      />
                      <Chip
                        label={item.active !== false ? 'Active' : 'Deactivated'}
                        size="small"
                        variant="soft"
                        color={item.active !== false ? 'success' : 'error'}
                      />
                    </Stack>
                  </Stack>
                ))}
              </Stack>
            )}
          </Card>
        </Stack>
      </Container>
    </>
  );
}
