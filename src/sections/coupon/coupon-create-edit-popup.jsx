import PropTypes from 'prop-types';
import { Controller } from 'react-hook-form';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import { LoadingButton } from '@mui/lab';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import CircularProgress from '@mui/material/CircularProgress';

import useCreateEditCoupon from 'src/hooks/coupons/use-create-edit-coupon';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFTextField } from 'src/components/hook-form';

const CouponCreateEditPopup = ({ handleClose, open, data }) => {
  const {
    t,
    isEdit,
    loading,
    fetchLoading,
    errorMsg,
    methods,
    control,
    setValue,
    onSubmit,
  } = useCreateEditCoupon({
    handleClose,
    open,
    data,
  });

  return (
    <PopupModal
      width="large"
      title={
        isEdit
          ? t('coupons.edit_coupon') || 'Edit Coupon'
          : t('coupons.add_coupon') || 'Add Coupon'
      }
      handleClose={handleClose}
      open={open}
    >
      {fetchLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <FormProvider methods={methods} onSubmit={onSubmit}>
          <Stack spacing={3} sx={{ pt: 1 }}>
            {!!errorMsg && <Alert severity="error">{errorMsg}</Alert>}

            {/* Coupon Name (Uppercase Code) */}
            <RHFTextField
              name="name"
              label={t('coupons.fields.name') || 'Coupon Code'}
              placeholder={t('coupons.fields.name_placeholder') || 'e.g. SAVE20'}
              helperText={
                t('coupons.fields.name_help') ||
                'Must be 2-50 characters, saved in uppercase'
              }
              inputProps={{
                style: { textTransform: 'uppercase' },
                maxLength: 50,
              }}
              onChange={(e) => {
                setValue('name', e.target.value.toUpperCase(), { shouldValidate: true });
              }}
            />

            {/* Discount Percentage */}
            <RHFTextField
              name="discount"
              type="number"
              label={t('coupons.fields.discount') || 'Discount Percentage'}
              placeholder={t('coupons.fields.discount_placeholder') || 'e.g. 20'}
              helperText={
                t('coupons.fields.discount_help') || 'Percentage between 0 and 100'
              }
              InputProps={{
                endAdornment: <InputAdornment position="end">%</InputAdornment>,
              }}
              inputProps={{
                min: 0,
                max: 100,
                step: 'any',
              }}
            />

            {/* Expiry Date (Picker with minDate = today) */}
            <Controller
              name="expire"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <DatePicker
                  label={t('coupons.fields.expire') || 'Expiry Date'}
                  value={field.value ? new Date(field.value) : null}
                  onChange={(newValue) => {
                    field.onChange(newValue);
                  }}
                  minDate={new Date()}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      error: !!error,
                      helperText:
                        error?.message ||
                        (t('coupons.fields.expire_help') ||
                          'Valid through 23:59:59 of selected date'),
                    },
                  }}
                />
              )}
            />

            {/* Action buttons */}
            <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ pt: 2 }}>
              <Button onClick={handleClose} variant="outlined" color="inherit" disabled={loading}>
                {t('common.cancel') || 'Cancel'}
              </Button>
              <LoadingButton loading={loading} variant="contained" type="submit">
                {isEdit
                  ? t('common.save_changes') || 'Save Changes'
                  : t('common.create') || 'Create'}
              </LoadingButton>
            </Stack>
          </Stack>
        </FormProvider>
      )}
    </PopupModal>
  );
};

CouponCreateEditPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};

export default CouponCreateEditPopup;
