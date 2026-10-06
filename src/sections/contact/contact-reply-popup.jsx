import PropTypes from 'prop-types';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import MenuItem from '@mui/material/MenuItem';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { LoadingButton } from '@mui/lab';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFSelect, RHFTextField } from 'src/components/hook-form';
import useReplyContact from 'src/hooks/contacts/use-reply-contact';

const ContactReplyPopup = ({ handleClose, open, data }) => {
  const {
    t,
    loading,
    errorMsg,
    methods,
    onSubmit,
  } = useReplyContact({
    handleClose,
    open,
    data,
  });

  const STATUS_OPTIONS = [
    { value: 'pending', label: t('contacts.status.pending') || 'Pending' },
    { value: 'in-progress', label: t('contacts.status.in_progress') || 'In Progress' },
    { value: 'resolved', label: t('contacts.status.resolved') || 'Resolved' },
  ];

  return (
    <PopupModal
      width="medium"
      title={t('contacts.reply_title') || 'Reply & Update Message Status'}
      handleClose={handleClose}
      open={open}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={3} sx={{ pt: 1 }}>
          {!!errorMsg && <Alert severity="error">{errorMsg}</Alert>}

          {/* Original message recap */}
          {data && (
            <Box sx={{ p: 2, bgcolor: 'background.neutral', borderRadius: 1 }}>
              <Typography variant="caption" color="text.secondary">
                {t('contacts.re_message_from') || 'Inquiry from'}: {data.name} ({data.email})
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600, mt: 0.5 }}>
                {data.subject}
              </Typography>
            </Box>
          )}

          <RHFSelect
            name="status"
            label={t('contacts.fields.status') || 'Update Status'}
          >
            {STATUS_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </RHFSelect>

          <RHFTextField
            name="reply"
            label={t('contacts.fields.reply') || 'Admin Reply / Resolution Note'}
            placeholder={
              t('contacts.fields.reply_placeholder') ||
              'Write your response or resolution details here...'
            }
            multiline
            rows={5}
          />

          <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ pt: 1 }}>
            <Button onClick={handleClose} variant="outlined" color="inherit">
              {t('common.cancel') || 'Cancel'}
            </Button>
            <LoadingButton loading={loading} variant="contained" type="submit">
              {t('contacts.save_reply') || 'Save Reply & Status'}
            </LoadingButton>
          </Stack>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
};

ContactReplyPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};

export default ContactReplyPopup;
