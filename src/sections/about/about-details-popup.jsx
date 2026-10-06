import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Avatar from '@mui/material/Avatar';
import Grid from '@mui/material/Grid';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import Iconify from 'src/components/iconify';
import { useTranslate } from 'src/locales';

export default function AboutDetailsPopup({ handleClose, open, data = {} }) {
  const { t } = useTranslate();
  const { _id, title, description, createdAt, updatedAt } = data || {};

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
      title={t('about.about_details') || 'About Document Details'}
      handleClose={handleClose}
      open={open}
    >
      <Stack spacing={3} sx={{ pt: 1 }}>
        {/* Header Section */}
        <Stack spacing={2} direction="row" alignItems="center">
          <Avatar
            variant="rounded"
            sx={{
              width: 64,
              height: 64,
              bgcolor: 'primary.lighter',
              color: 'primary.main',
              fontWeight: 700,
              fontSize: '1.5rem',
            }}
          >
            {title ? title.charAt(0).toUpperCase() : <Iconify icon="solar:info-circle-bold" width={32} />}
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6">{title || '—'}</Typography>
            <Typography variant="body2" color="text.secondary">
              {t('common.id') || 'ID'}: {_id || '—'}
            </Typography>
          </Box>
        </Stack>

        <Divider />

        {/* Full Description */}
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', fontWeight: 600 }}>
            {t('about.fields.description') || 'Description'}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              mt: 1,
              p: 2,
              borderRadius: 1,
              bgcolor: 'background.neutral',
              whiteSpace: 'pre-wrap',
              lineHeight: 1.7,
            }}
          >
            {description || '—'}
          </Typography>
        </Box>

        <Divider />

        {/* Timestamps Grid */}
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              {t('about.fields.created_at') || 'Created Date'}
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatDate(createdAt)}
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              {t('about.fields.updated_at') || 'Last Updated'}
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatDate(updatedAt)}
            </Typography>
          </Grid>
        </Grid>
      </Stack>
    </PopupModal>
  );
}

AboutDetailsPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};
