import { useRef } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Alert from '@mui/material/Alert';
import { LoadingButton } from '@mui/lab';

import PageHeader from 'src/components/shared/page-header';
import FormProvider, { RHFTextField } from 'src/components/hook-form';
import ConfirmDialog from 'src/components/custom-dialog/confirm-dialog';
import Iconify from 'src/components/iconify';
import { useSettingsContext } from 'src/components/settings';
import { useProfile } from './hooks/use-profile';

export default function ProfileView() {
  const settings = useSettingsContext();
  const fileInputRef = useRef(null);

  const {
    user,
    avatarPreview,
    handleAvatarChange,
    profileMethods,
    profileLoading,
    onUpdateProfile,
    passwordMethods,
    passwordLoading,
    onChangePassword,
    openDeactivateConfirm,
    setOpenDeactivateConfirm,
    deactivateLoading,
    onDeactivateAccount,
  } = useProfile();

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      handleAvatarChange(file);
    }
  };

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <PageHeader title="My Profile" />

      <Box my={3} sx={{ width: '100%', height: '1px', bgcolor: 'divider' }} />

      <Stack spacing={4}>
        {/* Profile Information Card */}
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 3 }}>
            Personal Information
          </Typography>

          <FormProvider methods={profileMethods} onSubmit={onUpdateProfile}>
            <Stack spacing={3}>
              <Stack direction="row" spacing={3} alignItems="center">
                <Box sx={{ position: 'relative' }}>
                  <Avatar
                    src={avatarPreview || undefined}
                    alt={user?.name}
                    sx={{ width: 80, height: 80, fontSize: '2rem', bgcolor: 'primary.lighter', color: 'primary.main', fontWeight: 700 }}
                  >
                    {user?.name ? user.name.charAt(0).toUpperCase() : <Iconify icon="solar:user-bold" width={40} />}
                  </Avatar>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleFileSelect}
                  />
                  <Button
                    size="small"
                    variant="soft"
                    sx={{ mt: 1, display: 'block', mx: 'auto' }}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Upload Photo
                  </Button>
                </Box>

                <Box>
                  <Typography variant="subtitle1">{user?.name || 'User'}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {user?.email}
                  </Typography>
                  <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                    <Chip
                      label={user?.role || 'user'}
                      size="small"
                      color="primary"
                      sx={{ textTransform: 'capitalize', fontWeight: 600 }}
                    />
                    <Chip
                      label={user?.active !== false ? 'Active' : 'Deactivated'}
                      size="small"
                      variant="soft"
                      color={user?.active !== false ? 'success' : 'error'}
                      sx={{ fontWeight: 600 }}
                    />
                  </Stack>
                </Box>
              </Stack>

              <Divider />

              <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
                <RHFTextField name="name" label="Full Name" />
                <RHFTextField name="phone" label="Phone Number" />
              </Stack>

              <RHFTextField name="email" label="Email Address" />

              <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                <LoadingButton
                  type="submit"
                  variant="contained"
                  loading={profileLoading}
                >
                  Save Changes
                </LoadingButton>
              </Box>
            </Stack>
          </FormProvider>
        </Card>

        {/* Change Password Card */}
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 1 }}>
            Change Password
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Change your password by entering your current password and a new password (8-20 characters).
          </Typography>

          <FormProvider methods={passwordMethods} onSubmit={onChangePassword}>
            <Stack spacing={2.5}>
              <RHFTextField
                name="password"
                type="password"
                label="Current Password"
              />
              <RHFTextField
                name="newPassword"
                type="password"
                label="New Password"
                helperText="Must be 8-20 characters and different from current password"
              />

              <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                <LoadingButton
                  type="submit"
                  variant="contained"
                  loading={passwordLoading}
                >
                  Update Password
                </LoadingButton>
              </Box>
            </Stack>
          </FormProvider>
        </Card>

        {/* Deactivate Account (Danger Zone) */}
        <Card sx={{ p: 3, border: '1px solid', borderColor: 'error.light' }}>
          <Typography variant="h6" color="error.main" sx={{ mb: 1 }}>
            Deactivate Account
          </Typography>
          <Alert severity="warning" sx={{ mb: 2 }}>
            Deactivating your account sets your status to inactive and logs you out immediately.
            From this point, all auth calls return 403. You will not be able to self-reactivate and must contact support.
          </Alert>

          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button
              variant="contained"
              color="error"
              onClick={() => setOpenDeactivateConfirm(true)}
            >
              Deactivate My Account
            </Button>
          </Box>
        </Card>
      </Stack>

      {/* Confirmation Dialog */}
      <ConfirmDialog
        open={openDeactivateConfirm}
        onClose={() => setOpenDeactivateConfirm(false)}
        title="Deactivate Account?"
        content="Are you sure you want to deactivate your account? You will be logged out immediately and will need to contact support to reactivate your account."
        action={
          <LoadingButton
            variant="contained"
            color="error"
            loading={deactivateLoading}
            onClick={onDeactivateAccount}
          >
            Deactivate Account
          </LoadingButton>
        }
      />
    </Container>
  );
}
