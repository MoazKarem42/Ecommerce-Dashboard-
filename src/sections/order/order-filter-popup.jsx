import PropTypes from 'prop-types';
import { useMemo, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFSelect } from 'src/components/hook-form';
import { useTranslate } from 'src/locales';

export default function OrderFilterPopup({
  open,
  handleClose,
  filters,
  onFilterChange,
  onClearFilters,
  hasActiveFilters = false,
}) {
  const { t } = useTranslate();

  const deliveryOptions = useMemo(
    () => [
      { value: '', label: t('orders.filters.all') || 'All' },
      { value: 'true', label: t('orders.filters.only_delivered') || 'Delivered' },
      { value: 'false', label: t('orders.filters.only_not_delivered') || 'Not Delivered' },
    ],
    [t]
  );

  const paymentOptions = useMemo(
    () => [
      { value: '', label: t('orders.filters.all') || 'All' },
      { value: 'true', label: t('orders.filters.only_paid') || 'Paid' },
      { value: 'false', label: t('orders.filters.only_unpaid') || 'Unpaid' },
    ],
    [t]
  );

  const cancellationOptions = useMemo(
    () => [
      { value: '', label: t('orders.filters.all') || 'All' },
      { value: 'false', label: t('orders.filters.only_active') || 'Active (Not Cancelled)' },
      { value: 'true', label: t('orders.filters.only_cancelled') || 'Cancelled' },
    ],
    [t]
  );

  const methods = useForm({
    defaultValues: {
      isDelivered: filters?.isDelivered ?? '',
      isPaid: filters?.isPaid ?? '',
      isCancelled: filters?.isCancelled ?? '',
    },
  });

  const { reset, handleSubmit } = methods;

  useEffect(() => {
    if (open) {
      reset({
        isDelivered: filters?.isDelivered ?? '',
        isPaid: filters?.isPaid ?? '',
        isCancelled: filters?.isCancelled ?? '',
      });
    }
  }, [open, filters, reset]);

  const onSubmit = handleSubmit((formValues) => {
    onFilterChange?.('isDelivered', formValues.isDelivered ?? '');
    onFilterChange?.('isPaid', formValues.isPaid ?? '');
    onFilterChange?.('isCancelled', formValues.isCancelled ?? '');
    handleClose();
  });

  const handleClearAll = () => {
    reset({
      isDelivered: '',
      isPaid: '',
      isCancelled: '',
    });
    onClearFilters?.();
    handleClose();
  };

  const hasDraftOrActiveFilters = Boolean(
    filters?.isDelivered !== '' ||
    filters?.isPaid !== '' ||
    filters?.isCancelled !== '' ||
    hasActiveFilters
  );

  return (
    <PopupModal
      width="large"
      title={t('orders.filters.filter_title') || t('orders.filters.title') || 'Filter Orders'}
      handleClose={handleClose}
      open={open}
      replacedWithCloseBtn={
        hasDraftOrActiveFilters ? (
          <Typography
            onClick={handleClearAll}
            color="error.main"
            variant="body2"
            sx={{ cursor: 'pointer', fontWeight: 600 }}
          >
            {t('orders.filters.clear_filters') || 'Clear All'}
          </Typography>
        ) : null
      }
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2} mt={1}>
          <RHFSelect
            name="isDelivered"
            label={t('orders.filters.delivery_status') || 'Delivery Status'}
            placeholder={t('orders.filters.all') || 'All'}
            options={deliveryOptions}
            noSearch
          />

          <RHFSelect
            name="isPaid"
            label={t('orders.filters.payment_status') || 'Payment Status'}
            placeholder={t('orders.filters.all') || 'All'}
            options={paymentOptions}
            noSearch
          />

          <RHFSelect
            name="isCancelled"
            label={t('orders.filters.cancellation_status') || 'Cancellation Status'}
            placeholder={t('orders.filters.all') || 'All'}
            options={cancellationOptions}
            noSearch
          />
        </Stack>

        <Stack direction="row" gap={2} my={3} pt={4} justifyContent="end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('common.cancel') || 'Cancel'}
          </Button>
          <Button variant="contained" type="submit">
            {t('orders.filters.apply_filters') || 'Apply Filter'}
          </Button>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
}

OrderFilterPopup.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  filters: PropTypes.object,
  onFilterChange: PropTypes.func.isRequired,
  onClearFilters: PropTypes.func.isRequired,
  hasActiveFilters: PropTypes.bool,
};
