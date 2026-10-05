import PropTypes from 'prop-types';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import { LoadingButton } from '@mui/lab';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFTextField } from 'src/components/hook-form';
import { RHFSelect } from 'src/components/hook-form/rhf-select';
import useCreateEditSubCategory from 'src/hooks/categories/use-create-edit-sub-category';

const SubCategoryCreateEditPopup = ({ handleClose, open, data, defaultCategoryId }) => {
  const {
    t,
    isEdit,
    loading,
    errorMsg,
    methods,
    categoryOptions,
    onSubmit,
  } = useCreateEditSubCategory({
    handleClose,
    open,
    data,
    defaultCategoryId,
  });

  return (
    <PopupModal
      width="large"
      title={
        isEdit
          ? t('sub_categories.edit_sub_category') || 'Edit Sub-Category'
          : t('sub_categories.add_sub_category') || 'Add Sub-Category'
      }
      handleClose={handleClose}
      open={open}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={3} sx={{ pt: 1 }}>
          {!!errorMsg && <Alert severity="error">{errorMsg}</Alert>}

          <RHFTextField
            name="name"
            label={t('sub_categories.fields.name') || 'Sub-Category Name'}
            placeholder={
              t('sub_categories.fields.name_placeholder') || 'Enter sub-category name'
            }
          />

          <RHFSelect
            name="category"
            label={t('sub_categories.fields.category') || 'Parent Category'}
            options={categoryOptions}
          />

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

SubCategoryCreateEditPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
  defaultCategoryId: PropTypes.string,
};

export default SubCategoryCreateEditPopup;
