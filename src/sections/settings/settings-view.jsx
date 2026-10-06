import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid2';
import Alert from '@mui/material/Alert';
import Typography from '@mui/material/Typography';
import { LoadingButton } from '@mui/lab';

import PageHeader from '@/components/shared/page-header';
import Iconify from 'src/components/iconify';
import { useSettingsContext } from 'src/components/settings';
import FormProvider, { RHFTextField } from 'src/components/hook-form';
import { mainCardStyle } from 'src/shared';

import SettingsPreviewCard from './settings-preview-card';
import SettingsResetDialog from './settings-reset-dialog';
import useSettingsView from 'src/hooks/settings/use-settings-view';

export default function SettingsView() {
  const settings = useSettingsContext();
  const {
    t,
    methods,
    saving,
    resetting,
    resetDialogOpen,
    setResetDialogOpen,
    errorMsg,
    currentValues,
    rawData,
    onSubmit,
    handleResetToDefaults,
  } = useSettingsView();

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      {/* Top Header */}
      <Stack
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        spacing={2}
      >
        <PageHeader title={t('settings.title') || 'Store Settings'} />

        <Button
          variant="outlined"
          color="warning"
          startIcon={<Iconify icon="solar:restart-bold" />}
          onClick={() => setResetDialogOpen(true)}
        >
          {t('settings.reset_btn') || 'Reset to Defaults'}
        </Button>
      </Stack>

      <Box my={3} sx={{ width: '100%', height: '1px', bgcolor: 'divider' }} />

      {!!errorMsg && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {errorMsg}
        </Alert>
      )}

      {/* Main Grid: Form on left, Live preview on right */}
      <Grid container spacing={3}>
        {/* Settings Form */}
        <Grid size={{ xs: 12, md: 7 }}>
          <FormProvider methods={methods} onSubmit={onSubmit}>
            <Stack spacing={3}>
              {/* Card 1: Contact Details */}
              <Box sx={{ ...mainCardStyle, p: 3 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>
                  {t('settings.contact_info_title') || 'Store Contact Information'}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  {t('settings.contact_info_desc') ||
                    'Public contact details shown to customers across invoices, store header, and contact pages.'}
                </Typography>

                <Stack spacing={2.5}>
                  <RHFTextField
                    name="email"
                    label={t('settings.fields.email') || 'Store Support Email'}
                    placeholder="support@audiostore.com"
                  />

                  <RHFTextField
                    name="phone"
                    label={t('settings.fields.phone') || 'Customer Care Phone'}
                    placeholder="+1 (800) 555-0199 or +20 100 123 4567"
                  />

                  <RHFTextField
                    name="address"
                    label={t('settings.fields.address') || 'Physical Store Address'}
                    placeholder="e.g. 15 Nasr City, Cairo, Egypt"
                    multiline
                    rows={2}
                  />
                </Stack>
              </Box>

              {/* Card 2: Operating Days and Hours */}
              <Box sx={{ ...mainCardStyle, p: 3 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>
                  {t('settings.hours_title') || 'Business Days & Operating Hours'}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  {t('settings.hours_desc') ||
                    'Define the store opening days and working schedule for customer assistance.'}
                </Typography>

                <Stack spacing={2.5}>
                  <RHFTextField
                    name="storeDays"
                    label={t('settings.fields.store_days') || 'Operating Days'}
                    placeholder="e.g. Monday - Saturday or Saturday - Thursday"
                  />

                  <RHFTextField
                    name="workingHours"
                    label={t('settings.fields.working_hours') || 'Working Hours'}
                    placeholder="e.g. 09:00 AM - 09:00 PM"
                  />
                </Stack>
              </Box>

              {/* Submit Button */}
              <Stack direction="row" justifyContent="flex-end" sx={{ pt: 1 }}>
                <LoadingButton
                  type="submit"
                  variant="contained"
                  size="large"
                  loading={saving}
                  startIcon={<Iconify icon="solar:disk-bold" />}
                  sx={{ minWidth: 160 }}
                >
                  {t('common.save_changes') || 'Save Settings'}
                </LoadingButton>
              </Stack>
            </Stack>
          </FormProvider>
        </Grid>

        {/* Live Preview Card */}
        <Grid size={{ xs: 12, md: 5 }}>
          <SettingsPreviewCard
            values={currentValues}
            lastUpdated={rawData?.updatedAt}
          />
        </Grid>
      </Grid>

      {/* Reset Confirmation Dialog */}
      <SettingsResetDialog
        open={resetDialogOpen}
        onClose={() => setResetDialogOpen(false)}
        onConfirm={handleResetToDefaults}
        loading={resetting}
      />
    </Container>
  );
}
