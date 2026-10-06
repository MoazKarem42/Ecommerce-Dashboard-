import PropTypes from 'prop-types';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import { LoadingButton } from '@mui/lab';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFTextField } from 'src/components/hook-form';
import useBatchAbout from 'src/hooks/about/use-batch-about';

const AboutBatchPopup = ({ handleClose, open, currentItems }) => {
  const {
    t,
    loading,
    errorMsg,
    methods,
    onSubmit,
  } = useBatchAbout({
    handleClose,
    open,
    currentItems,
  });

  return (
    <PopupModal
      width="large"
      title={t('about.batch_title') || 'Batch Replace All 3 About Documents'}
      handleClose={handleClose}
      open={open}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={3} sx={{ pt: 1, maxHeight: '70vh', overflowY: 'auto', pr: 1 }}>
          <Alert severity="info">
            {t('about.batch_info') ||
              'This operation will replace all 3 About documents at once with the contents specified below.'}
          </Alert>

          {!!errorMsg && <Alert severity="error">{errorMsg}</Alert>}

          {/* Section 1 */}
          <Box sx={{ p: 2, borderRadius: 1.5, border: '1px solid', borderColor: 'divider' }}>
            <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 700, color: 'primary.main' }}>
              1. {t('about.section_1') || 'Section 1 (e.g. About Our Store)'}
            </Typography>
            <Stack spacing={2}>
              <RHFTextField name="item1_title" label={t('about.fields.title') || 'Title'} />
              <RHFTextField
                name="item1_description"
                label={t('about.fields.description') || 'Description'}
                multiline
                rows={3}
              />
            </Stack>
          </Box>

          {/* Section 2 */}
          <Box sx={{ p: 2, borderRadius: 1.5, border: '1px solid', borderColor: 'divider' }}>
            <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 700, color: 'primary.main' }}>
              2. {t('about.section_2') || 'Section 2 (e.g. Our Mission)'}
            </Typography>
            <Stack spacing={2}>
              <RHFTextField name="item2_title" label={t('about.fields.title') || 'Title'} />
              <RHFTextField
                name="item2_description"
                label={t('about.fields.description') || 'Description'}
                multiline
                rows={3}
              />
            </Stack>
          </Box>

          {/* Section 3 */}
          <Box sx={{ p: 2, borderRadius: 1.5, border: '1px solid', borderColor: 'divider' }}>
            <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 700, color: 'primary.main' }}>
              3. {t('about.section_3') || 'Section 3 (e.g. Our Vision)'}
            </Typography>
            <Stack spacing={2}>
              <RHFTextField name="item3_title" label={t('about.fields.title') || 'Title'} />
              <RHFTextField
                name="item3_description"
                label={t('about.fields.description') || 'Description'}
                multiline
                rows={3}
              />
            </Stack>
          </Box>

          <Divider />

          <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ pt: 1 }}>
            <Button onClick={handleClose} variant="outlined" color="inherit">
              {t('common.cancel') || 'Cancel'}
            </Button>
            <LoadingButton loading={loading} variant="contained" type="submit">
              {t('common.save_changes') || 'Replace All 3 Sections'}
            </LoadingButton>
          </Stack>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
};

AboutBatchPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  currentItems: PropTypes.array,
};

export default AboutBatchPopup;
