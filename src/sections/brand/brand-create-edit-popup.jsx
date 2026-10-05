import PropTypes from 'prop-types';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { LoadingButton } from '@mui/lab';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFTextField } from 'src/components/hook-form';
import { RHFUploadBox } from 'src/components/hook-form/rhf-upload';
import Iconify from 'src/components/iconify';
import useCreateEditBrand from 'src/hooks/brands/use-create-edit-brand';

const BrandCreateEditPopup = ({ handleClose, open, data }) => {
  const {
    t,
    isEdit,
    loading,
    errorMsg,
    methods,
    currentImage,
    handleDrop,
    handleRemoveImage,
    onSubmit,
  } = useCreateEditBrand({
    handleClose,
    open,
    data,
  });

  return (
    <PopupModal
      width="large"
      title={
        isEdit
          ? t('brands.edit_brand') || 'Edit Brand'
          : t('brands.add_brand') || 'Add Brand'
      }
      handleClose={handleClose}
      open={open}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={3} sx={{ pt: 1 }}>
          {!!errorMsg && <Alert severity="error">{errorMsg}</Alert>}

          <RHFTextField
            name="name"
            label={t('brands.fields.name') || 'Brand Name'}
            placeholder={
              t('brands.fields.name_placeholder') || 'Enter brand name (2-50 characters)'
            }
          />

          <Box>
            <Stack direction="row" alignItems="center" justifyContent="space-between" mb={1}>
              <Typography variant="subtitle2">
                {t('brands.fields.image') || 'Brand Image'}
              </Typography>
              {Boolean(currentImage) && (
                <Button
                  size="small"
                  color="error"
                  startIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
                  onClick={handleRemoveImage}
                >
                  {t('brands.fields.remove_image') || 'Remove Image'}
                </Button>
              )}
            </Stack>

            <RHFUploadBox
              name="image"
              onDrop={handleDrop}
              accept={{ 'image/*': [] }}
              helperText={
                t('brands.fields.image_upload_help') || 'Click or drag image to upload'
              }
            />
          </Box>

          <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ pt: 2 }}>
            <Button onClick={handleClose} variant="outlined" color="inherit">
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
    </PopupModal>
  );
};

BrandCreateEditPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};

export default BrandCreateEditPopup;
