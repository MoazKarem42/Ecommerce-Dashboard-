import PropTypes from 'prop-types';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import { LoadingButton } from '@mui/lab';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFTextField } from 'src/components/hook-form';
import useCreateEditAbout from 'src/hooks/about/use-create-edit-about';

const AboutCreateEditPopup = ({ handleClose, open, data }) => {
  const {
    t,
    isEdit,
    loading,
    errorMsg,
    methods,
    onSubmit,
  } = useCreateEditAbout({
    handleClose,
    open,
    data,
  });

  return (
    <PopupModal
      width="large"
      title={
        isEdit
          ? t('about.edit_about') || 'Edit About Document'
          : t('about.add_about') || 'Add About Document'
      }
      handleClose={handleClose}
      open={open}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={3} sx={{ pt: 1 }}>
          {!!errorMsg && <Alert severity="error">{errorMsg}</Alert>}

          <RHFTextField
            name="title"
            label={t('about.fields.title') || 'Section Title'}
            placeholder={
              t('about.fields.title_placeholder') || 'e.g. About Our Store, Our Mission, Our Vision'
            }
          />

          <RHFTextField
            name="description"
            label={t('about.fields.description') || 'Section Description'}
            placeholder={
              t('about.fields.description_placeholder') || 'Enter the full description for this about section...'
            }
            multiline
            rows={5}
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

AboutCreateEditPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};

export default AboutCreateEditPopup;
