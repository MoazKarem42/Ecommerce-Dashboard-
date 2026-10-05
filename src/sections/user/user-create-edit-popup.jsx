import PropTypes from 'prop-types';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import { LoadingButton } from '@mui/lab';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFTextField } from 'src/components/hook-form';
import { RHFSelect } from 'src/components/hook-form/rhf-select';
import useUserCreateEditPopup from './hooks/use-create-edit-user';

const UserCreateEditPopup = ({ handleClose, open, data }) => {
  const { loading, errorMsg, methods, roleOptions, isCurrentUser, onSubmit } =
    useUserCreateEditPopup({
      handleClose,
      open,
      data,
    });

  return (
    <PopupModal
      width="large"
      title="Edit User"
      handleClose={handleClose}
      open={open}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={3} sx={{ pt: 1 }}>
          {!!errorMsg && <Alert severity="error">{errorMsg}</Alert>}

          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFTextField name="name" label="Full Name" />
            <RHFTextField name="phone" label="Phone Number" />
          </Stack>

          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFTextField name="email" label="Email Address" />
            <RHFSelect
              name="role"
              label="Role"
              options={roleOptions}
              disabled={isCurrentUser}
              helperText={isCurrentUser ? 'You cannot change your own role' : undefined}
            />
          </Stack>

          <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ pt: 2 }}>
            <Button onClick={handleClose} variant="outlined" color="inherit">
              Cancel
            </Button>
            <LoadingButton loading={loading} variant="contained" type="submit">
              Save Changes
            </LoadingButton>
          </Stack>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
};

UserCreateEditPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};

export default UserCreateEditPopup;
