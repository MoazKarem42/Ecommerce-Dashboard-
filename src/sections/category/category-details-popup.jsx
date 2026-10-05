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

export default function CategoryDetailsPopup({ handleClose, open, data = {} }) {
  const { t } = useTranslate();
  const { _id, name, slug, image, createdAt, updatedAt } = data || {};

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
      title={t('categories.category_details') || 'Category Details'}
      handleClose={handleClose}
      open={open}
    >
      <Stack spacing={3} sx={{ pt: 1 }}>
        {/* Header Section */}
        <Stack spacing={2} direction="row" alignItems="center">
          <Avatar
            src={image || undefined}
            alt={name}
            variant="rounded"
            sx={{
              width: 72,
              height: 72,
              bgcolor: 'primary.lighter',
              color: 'primary.main',
              fontWeight: 700,
              fontSize: '1.5rem',
            }}
          >
            {name ? (
              name.charAt(0).toUpperCase()
            ) : (
              <Iconify icon="solar:folder-with-files-bold" width={36} />
            )}
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6">{name || '—'}</Typography>
            <Typography variant="body2" color="text.secondary">
              {t('common.id') || 'ID'}: {_id || '—'}
            </Typography>
            {slug && (
              <Typography variant="caption" color="text.secondary" display="block">
                {t('categories.fields.slug') || 'Slug'}: {slug}
              </Typography>
            )}
          </Box>
        </Stack>

        <Divider />

        {/* Detailed Information Grid */}
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              {t('categories.fields.name') || 'Category Name'}
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {name || '—'}
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              {t('categories.fields.slug') || 'Slug'}
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {slug || '—'}
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              {t('categories.fields.created_at') || 'Created Date'}
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatDate(createdAt)}
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              {t('categories.fields.updated_at') || 'Last Updated'}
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

CategoryDetailsPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};
