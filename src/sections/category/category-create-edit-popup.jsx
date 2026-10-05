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
import useCreateEditCategory from 'src/hooks/categories/use-create-edit-category';

const CategoryCreateEditPopup = ({ handleClose, open, data }) => {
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
  } = useCreateEditCategory({
    handleClose,
    open,
    data,
  });

  return (
    <PopupModal
      width="large"
      title={
        isEdit
          ? t('categories.edit_category') || 'Edit Category'
          : t('categories.add_category') || 'Add Category'
      }
      handleClose={handleClose}
      open={open}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={3} sx={{ pt: 1 }}>
          {!!errorMsg && <Alert severity="error">{errorMsg}</Alert>}

          <RHFTextField
            name="name"
            label={t('categories.fields.name') || 'Category Name'}
            placeholder={
              t('categories.fields.name_placeholder') || 'Enter category name (2-50 characters)'
            }
          />

          <Box>
            <Stack direction="row" alignItems="center" justifyContent="space-between" mb={1}>
              <Typography variant="subtitle2">
                {t('categories.fields.image') || 'Category Image'}
              </Typography>
              {Boolean(currentImage) && (
                <Button
                  size="small"
                  color="error"
                  startIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
                  onClick={handleRemoveImage}
                >
                  {t('categories.fields.remove_image') || 'Remove Image'}
                </Button>
              )}
            </Stack>

            <RHFUploadBox
              name="image"
              onDrop={handleDrop}
              accept={{ 'image/*': [] }}
              helperText={
                t('categories.fields.image_upload_help') || 'Click or drag image to upload'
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

CategoryCreateEditPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};

export default CategoryCreateEditPopup;
