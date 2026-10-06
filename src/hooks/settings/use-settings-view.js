import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useSnackbar } from 'notistack';

import SettingsApiEndpoints from 'src/services/settings/api';
import { useGetSettings } from 'src/services/settings/queries';
import { queryClient } from 'src/utils/react-query';
import { handleApiError } from 'src/utils/api-error';
import { useTranslate } from 'src/locales';

export default function useSettingsView() {
  const { t } = useTranslate();
  const { enqueueSnackbar } = useSnackbar();

  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const settingsQuery = useGetSettings();
  const rawData = settingsQuery?.data?.data || settingsQuery?.data || {};

  const SettingsSchema = useMemo(
    () =>
      Yup.object().shape({
        email: Yup.string()
          .trim()
          .required(t('settings.validation.email_required') || 'Email is required')
          .email(t('settings.validation.email_invalid') || 'Invalid email address'),
        phone: Yup.string()
          .trim()
          .required(t('settings.validation.phone_required') || 'Phone is required'),
        address: Yup.string()
          .trim()
          .required(t('settings.validation.address_required') || 'Address is required')
          .min(3, t('settings.validation.address_min') || 'Address must be at least 3 characters'),
        storeDays: Yup.string()
          .trim()
          .required(t('settings.validation.store_days_required') || 'Business days are required'),
        workingHours: Yup.string()
          .trim()
          .required(t('settings.validation.working_hours_required') || 'Working hours are required'),
      }),
    [t]
  );

  const methods = useForm({
    resolver: yupResolver(SettingsSchema),
    defaultValues: {
      email: '',
      phone: '',
      address: '',
      storeDays: '',
      workingHours: '',
    },
  });

  const {
    handleSubmit,
    reset,
    setError,
    watch,
    formState: { isDirty, errors },
  } = methods;

  const currentValues = watch();

  // Populate form with fetched settings
  useEffect(() => {
    if (rawData && (rawData.email || rawData.phone || rawData.address)) {
      reset({
        email: rawData.email || '',
        phone: rawData.phone || '',
        address: rawData.address || '',
        storeDays: rawData.storeDays || '',
        workingHours: rawData.workingHours || '',
      });
    }
  }, [rawData, reset]);

  // Submit / Save settings
  const onSubmit = handleSubmit(async (formValues) => {
    setSaving(true);
    setErrorMsg('');

    try {
      await SettingsApiEndpoints.updateSettings(formValues);
      enqueueSnackbar(
        t('settings.toasts.saved_success') || 'Store settings updated successfully',
        { variant: 'success' }
      );
      queryClient.invalidateQueries({ queryKey: ['store-settings'] });
      reset(formValues);
    } catch (error) {
      const msg = handleApiError(error, setError);
      setErrorMsg(msg);
      enqueueSnackbar(msg, { variant: 'error' });
    } finally {
      setSaving(false);
    }
  });

  // Reset to default settings
  const handleResetToDefaults = async () => {
    setResetting(true);
    try {
      const response = await SettingsApiEndpoints.resetSettings();
      enqueueSnackbar(
        t('settings.toasts.reset_success') || 'Settings reset to default successfully',
        { variant: 'success' }
      );
      queryClient.invalidateQueries({ queryKey: ['store-settings'] });

      const defaults = response?.data?.data || response?.data || {};
      reset({
        email: defaults.email || 'support@audiostore.com',
        phone: defaults.phone || '+1 (800) 555-0199',
        address: defaults.address || '742 Evergreen Terrace, Springfield, OR 97477',
        storeDays: defaults.storeDays || 'Monday - Saturday',
        workingHours: defaults.workingHours || '09:00 AM - 09:00 PM',
      });
      setResetDialogOpen(false);
    } catch (error) {
      const msg = handleApiError(error);
      enqueueSnackbar(msg, { variant: 'error' });
    } finally {
      setResetting(false);
    }
  };

  return {
    t,
    methods,
    errors,
    isDirty,
    saving,
    resetting,
    resetDialogOpen,
    setResetDialogOpen,
    errorMsg,
    currentValues,
    settingsQuery,
    rawData,
    onSubmit,
    handleResetToDefaults,
  };
}
