import { useState } from 'react';
import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import { RouterLink } from 'src/routes/components';
import { paths } from 'src/routes/paths';

import PageHeader from 'src/components/shared/page-header';
import Iconify from 'src/components/iconify';
import { useSettingsContext } from 'src/components/settings';
import UserCreateEditPopup from './user-create-edit-popup';

export default function UserDetailView({ user }) {
  const settings = useSettingsContext();
  const [openEdit, setOpenEdit] = useState(false);

  const {
    _id,
    name,
    slug,
    email,
    phone,
    profileImg,
    role,
    active,
    wishList,
    addresses,
    createdAt,
    updatedAt,
  } = user || {};

  const isActive = Boolean(active ?? user?.isActive);

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    try {
      return new Date(dateString).toLocaleString();
    } catch {
      return dateString;
    }
  };

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <PageHeader
        title="User Details"
        rightSection={
          <Stack direction="row" spacing={1.5}>
            <Button
              component={RouterLink}
              href={paths.dashboard.users.root}
              variant="outlined"
              color="inherit"
              startIcon={<Iconify icon="eva:arrow-back-fill" />}
            >
              Back to Users
            </Button>
            <Button
              variant="contained"
              startIcon={<Iconify icon="solar:pen-bold" />}
              onClick={() => setOpenEdit(true)}
            >
              Edit User
            </Button>
          </Stack>
        }
      />

      <Box my={3} sx={{ width: '100%', height: '1px', bgcolor: 'divider' }} />

      <Stack spacing={3}>
        <Card sx={{ p: 3 }}>
          <Stack spacing={2} direction="row" alignItems="center">
            <Avatar
              src={profileImg || undefined}
              alt={name}
              sx={{ width: 72, height: 72, fontSize: '1.75rem', bgcolor: 'primary.lighter', color: 'primary.main', fontWeight: 700 }}
            >
              {name ? name.charAt(0).toUpperCase() : <Iconify icon="solar:user-bold" width={36} />}
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h5">{name || '—'}</Typography>
              <Typography variant="body2" color="text.secondary">
                User ID: {_id || '—'}
              </Typography>
              <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                <Chip
                  label={role || 'user'}
                  size="small"
                  color={role === 'admin' ? 'primary' : role === 'manager' ? 'secondary' : 'default'}
                  sx={{ textTransform: 'capitalize', fontWeight: 600 }}
                />
                <Chip
                  label={isActive ? 'Active' : 'Deactivated'}
                  size="small"
                  variant="soft"
                  color={isActive ? 'success' : 'error'}
                  sx={{ fontWeight: 600 }}
                />
              </Stack>
            </Box>
          </Stack>

          <Divider sx={{ my: 3 }} />

          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">
                Email Address
              </Typography>
              <Typography variant="body1" fontWeight={500}>
                {email || '—'}
              </Typography>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">
                Phone Number
              </Typography>
              <Typography variant="body1" fontWeight={500}>
                {phone || '—'}
              </Typography>
            </Grid>

            {slug && (
              <Grid item xs={12} sm={6}>
                <Typography variant="caption" color="text.secondary">
                  Slug
                </Typography>
                <Typography variant="body1" fontWeight={500}>
                  {slug}
                </Typography>
              </Grid>
            )}

            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">
                Wishlist Items
              </Typography>
              <Typography variant="body1" fontWeight={500}>
                {Array.isArray(wishList) ? wishList.length : 0} items
              </Typography>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">
                Created Date
              </Typography>
              <Typography variant="body1" fontWeight={500}>
                {formatDate(createdAt)}
              </Typography>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">
                Last Updated
              </Typography>
              <Typography variant="body1" fontWeight={500}>
                {formatDate(updatedAt)}
              </Typography>
            </Grid>
          </Grid>

          {Array.isArray(addresses) && addresses.length > 0 && (
            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
                Saved Addresses ({addresses.length})
              </Typography>
              <Grid container spacing={2}>
                {addresses.map((addr, idx) => (
                  <Grid item xs={12} sm={6} key={addr._id || idx}>
                    <Box
                      sx={{
                        p: 2,
                        borderRadius: 1,
                        bgcolor: 'background.neutral',
                        border: '1px solid',
                        borderColor: 'divider',
                      }}
                    >
                      <Typography variant="subtitle2">
                        {addr.alias || `Address #${idx + 1}`}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        {[addr.details, addr.city, addr.postalCode].filter(Boolean).join(', ')}
                      </Typography>
                      {addr.phone && (
                        <Typography variant="caption" color="text.secondary" display="block">
                          Phone: {addr.phone}
                        </Typography>
                      )}
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
        </Card>
      </Stack>

      <UserCreateEditPopup
        open={openEdit}
        handleClose={() => setOpenEdit(false)}
        data={user}
      />
    </Container>
  );
}

UserDetailView.propTypes = {
  user: PropTypes.object.isRequired,
};
