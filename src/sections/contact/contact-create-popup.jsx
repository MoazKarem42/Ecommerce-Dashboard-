import PropTypes from 'prop-types';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Grid from '@mui/material/Grid';
import { LoadingButton } from '@mui/lab';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFTextField } from 'src/components/hook-form';
import useCreateContact from 'src/hooks/contacts/use-create-contact';

const ContactCreatePopup = ({ handleClose, open }) => {
  const {
    t,
    loading,
    errorMsg,
    methods,
    onSubmit,
  } = useCreateContact({
    handleClose,
    open,
  });

  return (
    <PopupModal
      width="large"
      title={t('contacts.new_message') || 'Submit Contact Message'}
      handleClose={handleClose}
      open={open}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={3} sx={{ pt: 1 }}>
          {!!errorMsg && <Alert severity="error">{errorMsg}</Alert>}

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <RHFTextField
                name="name"
                label={t('contacts.fields.sender_name') || 'Sender Name'}
                placeholder="e.g. John Doe"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <RHFTextField
                name="email"
                label={t('contacts.fields.email') || 'Email Address'}
                placeholder="e.g. john@example.com"
              />
            </Grid>
          </Grid>

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <RHFTextField
                name="phone"
                label={t('contacts.fields.phone') || 'Phone Number'}
                placeholder="e.g. +1 555-0199"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <RHFTextField
                name="subject"
                label={t('contacts.fields.subject') || 'Subject'}
                placeholder="e.g. Order inquiry, Support question"
              />
            </Grid>
          </Grid>

          <RHFTextField
            name="message"
            label={t('contacts.fields.message') || 'Message Content'}
            placeholder="Type message here..."
            multiline
            rows={4}
          />

          <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ pt: 1 }}>
            <Button onClick={handleClose} variant="outlined" color="inherit">
              {t('common.cancel') || 'Cancel'}
            </Button>
            <LoadingButton loading={loading} variant="contained" type="submit">
              {t('contacts.submit_message') || 'Submit Message'}
            </LoadingButton>
          </Stack>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
};

ContactCreatePopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
};

export default ContactCreatePopup;
