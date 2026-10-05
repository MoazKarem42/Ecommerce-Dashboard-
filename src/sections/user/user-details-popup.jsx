import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import Iconify from 'src/components/iconify';

export default function UserDetailsInfoPopup({ handleClose, open, data = {} }) {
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
  } = data || {};

  const isActive = Boolean(active ?? data?.isActive);

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    try {
      return new Date(dateString).toLocaleString();
    } catch {
      return dateString;
    }
  };

  return (
    <PopupModal
      width="large"
      title="User Details"
      handleClose={handleClose}
      open={open}
    >
      <Stack spacing={3} sx={{ pt: 1 }}>
        {/* Header Section */}
        <Stack spacing={2} direction="row" alignItems="center">
          <Avatar
            src={profileImg || undefined}
            alt={name}
            sx={{ width: 64, height: 64, bgcolor: 'primary.lighter', color: 'primary.main', fontWeight: 700 }}
          >
            {name ? name.charAt(0).toUpperCase() : <Iconify icon="solar:user-bold" width={32} />}
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6">{name || '—'}</Typography>
            <Typography variant="body2" color="text.secondary">
              ID: {_id || '—'}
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

        <Divider />

        {/* Detailed Information Grid */}
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              Email Address
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {email || '—'}
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              Phone Number
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {phone || '—'}
            </Typography>
          </Grid>

          {slug && (
            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">
                Slug
              </Typography>
              <Typography variant="body2" fontWeight={500}>
                {slug}
              </Typography>
            </Grid>
          )}

          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              Wishlist Items
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {Array.isArray(wishList) ? wishList.length : 0} items
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              Saved Addresses
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {Array.isArray(addresses) ? addresses.length : 0} saved
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              Created Date
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatDate(createdAt)}
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              Last Updated
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatDate(updatedAt)}
            </Typography>
          </Grid>
        </Grid>

        {Array.isArray(addresses) && addresses.length > 0 && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              Addresses
            </Typography>
            <Stack spacing={1}>
              {addresses.map((addr, idx) => (
                <Box
                  key={addr._id || idx}
                  sx={{
                    p: 1.5,
                    borderRadius: 1,
                    bgcolor: 'background.neutral',
                    border: '1px solid',
                    borderColor: 'divider',
                  }}
                >
                  <Typography variant="body2" fontWeight={600}>
                    {addr.alias || `Address #${idx + 1}`}:
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {[addr.details, addr.city, addr.postalCode, addr.phone].filter(Boolean).join(', ')}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>
        )}
      </Stack>
    </PopupModal>
  );
}

UserDetailsInfoPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};