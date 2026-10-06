import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Avatar from '@mui/material/Avatar';

import Iconify from 'src/components/iconify';
import { mainCardStyle } from 'src/shared';
import { useTranslate } from 'src/locales';

export default function SettingsPreviewCard({ values, lastUpdated }) {
  const { t } = useTranslate();
  const { email, phone, address, storeDays, workingHours } = values;

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    try {
      return new Date(dateString).toLocaleString();
    } catch {
      return dateString;
    }
  };

  return (
    <Box sx={{ ...mainCardStyle, p: 3, position: 'sticky', top: 96 }}>
      {/* Header */}
      <Stack direction="row" alignItems="center" spacing={2} mb={2.5}>
        <Avatar
          variant="rounded"
          sx={{
            width: 52,
            height: 52,
            bgcolor: 'primary.lighter',
            color: 'primary.main',
            fontWeight: 700,
          }}
        >
          <Iconify icon="solar:shop-2-bold" width={28} />
        </Avatar>
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            {t('settings.store_preview') || 'Store Information Preview'}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {t('settings.live_preview') || 'Live preview as seen by public shoppers'}
          </Typography>
        </Box>
      </Stack>

      <Divider sx={{ mb: 2.5 }} />

      {/* Info List */}
      <Stack spacing={2.5}>
        {/* Email */}
        <Stack direction="row" spacing={1.5} alignItems="flex-start">
          <Avatar sx={{ width: 34, height: 34, bgcolor: 'action.hover', color: 'primary.main' }}>
            <Iconify icon="solar:letter-bold" width={18} />
          </Avatar>
          <Box>
            <Typography variant="caption" color="text.secondary">
              {t('settings.fields.email') || 'Support Email'}
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {email || '—'}
            </Typography>
          </Box>
        </Stack>

        {/* Phone */}
        <Stack direction="row" spacing={1.5} alignItems="flex-start">
          <Avatar sx={{ width: 34, height: 34, bgcolor: 'action.hover', color: 'primary.main' }}>
            <Iconify icon="solar:phone-bold" width={18} />
          </Avatar>
          <Box>
            <Typography variant="caption" color="text.secondary">
              {t('settings.fields.phone') || 'Customer Phone'}
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {phone || '—'}
            </Typography>
          </Box>
        </Stack>

        {/* Address */}
        <Stack direction="row" spacing={1.5} alignItems="flex-start">
          <Avatar sx={{ width: 34, height: 34, bgcolor: 'action.hover', color: 'primary.main' }}>
            <Iconify icon="solar:map-point-bold" width={18} />
          </Avatar>
          <Box>
            <Typography variant="caption" color="text.secondary">
              {t('settings.fields.address') || 'Store Physical Address'}
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {address || '—'}
            </Typography>
          </Box>
        </Stack>

        <Divider />

        {/* Working Days */}
        <Stack direction="row" spacing={1.5} alignItems="flex-start">
          <Avatar sx={{ width: 34, height: 34, bgcolor: 'action.hover', color: 'info.main' }}>
            <Iconify icon="solar:calendar-bold" width={18} />
          </Avatar>
          <Box>
            <Typography variant="caption" color="text.secondary">
              {t('settings.fields.store_days') || 'Store Days'}
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {storeDays || '—'}
            </Typography>
          </Box>
        </Stack>

        {/* Working Hours */}
        <Stack direction="row" spacing={1.5} alignItems="flex-start">
          <Avatar sx={{ width: 34, height: 34, bgcolor: 'action.hover', color: 'info.main' }}>
            <Iconify icon="solar:clock-circle-bold" width={18} />
          </Avatar>
          <Box>
            <Typography variant="caption" color="text.secondary">
              {t('settings.fields.working_hours') || 'Working Hours'}
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {workingHours || '—'}
            </Typography>
          </Box>
        </Stack>
      </Stack>

      {lastUpdated && (
        <Box mt={3} pt={2} sx={{ borderTop: '1px solid', borderColor: 'divider' }}>
          <Stack direction="row" alignItems="center" spacing={0.75} sx={{ color: 'text.secondary' }}>
            <Iconify icon="solar:history-bold" width={16} />
            <Typography variant="caption" color="text.secondary">
              {t('settings.fields.last_updated') || 'Last Updated'}: {formatDate(lastUpdated)}
            </Typography>
          </Stack>
        </Box>
      )}
    </Box>
  );
}

SettingsPreviewCard.propTypes = {
  values: PropTypes.object.isRequired,
  lastUpdated: PropTypes.string,
};
