import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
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

  const [localFilters, setLocalFilters] = useState({
    isDelivered: filters?.isDelivered ?? '',
    isPaid: filters?.isPaid ?? '',
    isCancelled: filters?.isCancelled ?? '',
  });

  useEffect(() => {
    if (open) {
      setLocalFilters({
        isDelivered: filters?.isDelivered ?? '',
        isPaid: filters?.isPaid ?? '',
        isCancelled: filters?.isCancelled ?? '',
      });
    }
  }, [open, filters]);

  const handleChange = (key, value) => {
    setLocalFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleApply = () => {
    Object.entries(localFilters).forEach(([key, val]) => {
      onFilterChange?.(key, val);
    });
    handleClose();
  };

  const handleClearAll = () => {
    setLocalFilters({
      isDelivered: '',
      isPaid: '',
      isCancelled: '',
    });
    onClearFilters?.();
    handleClose();
  };

  const hasDraftOrActiveFilters = Boolean(
    localFilters.isDelivered !== '' ||
    localFilters.isPaid !== '' ||
    localFilters.isCancelled !== '' ||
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
      <Grid container spacing={2.5} sx={{ mt: 0.5 }}>
        {/* Delivery Status Select */}
        <Grid item xs={12} sm={4}>
          <FormControl fullWidth size="medium">
            <InputLabel>{t('orders.filters.delivery_status') || 'Delivery Status'}</InputLabel>
            <Select
              value={localFilters.isDelivered}
              label={t('orders.filters.delivery_status') || 'Delivery Status'}
              onChange={(e) => handleChange('isDelivered', e.target.value)}
            >
              <MenuItem value="">
                <em>{t('orders.filters.all') || 'All'}</em>
              </MenuItem>
              <MenuItem value="true">{t('orders.filters.only_delivered') || 'Delivered'}</MenuItem>
              <MenuItem value="false">{t('orders.filters.only_not_delivered') || 'Not Delivered'}</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        {/* Payment Status Select */}
        <Grid item xs={12} sm={4}>
          <FormControl fullWidth size="medium">
            <InputLabel>{t('orders.filters.payment_status') || 'Payment Status'}</InputLabel>
            <Select
              value={localFilters.isPaid}
              label={t('orders.filters.payment_status') || 'Payment Status'}
              onChange={(e) => handleChange('isPaid', e.target.value)}
            >
              <MenuItem value="">
                <em>{t('orders.filters.all') || 'All'}</em>
              </MenuItem>
              <MenuItem value="true">{t('orders.filters.only_paid') || 'Paid'}</MenuItem>
              <MenuItem value="false">{t('orders.filters.only_unpaid') || 'Unpaid'}</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        {/* Cancellation Status Select */}
        <Grid item xs={12} sm={4}>
          <FormControl fullWidth size="medium">
            <InputLabel>{t('orders.filters.cancellation_status') || 'Cancellation Status'}</InputLabel>
            <Select
              value={localFilters.isCancelled}
              label={t('orders.filters.cancellation_status') || 'Cancellation Status'}
              onChange={(e) => handleChange('isCancelled', e.target.value)}
            >
              <MenuItem value="">
                <em>{t('orders.filters.all') || 'All'}</em>
              </MenuItem>
              <MenuItem value="false">{t('orders.filters.only_active') || 'Active (Not Cancelled)'}</MenuItem>
              <MenuItem value="true">{t('orders.filters.only_cancelled') || 'Cancelled'}</MenuItem>
            </Select>
          </FormControl>
        </Grid>
      </Grid>

      {/* Action Buttons */}
      <Stack direction="row" gap={2} my={3} pt={2} justifyContent="flex-end">
        <Button onClick={handleClose} variant="outlined" color="inherit">
          {t('common.cancel') || 'Cancel'}
        </Button>
        <Button onClick={handleApply} variant="contained" color="primary">
          {t('orders.filters.apply_filters') || 'Apply Filter'}
        </Button>
      </Stack>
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
