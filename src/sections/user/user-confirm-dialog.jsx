import PropTypes from 'prop-types';
import ConfirmDialog from 'src/components/custom-dialog/confirm-dialog';
import LoadingButton from '@mui/lab/LoadingButton';
import Iconify from 'src/components/iconify';

export default function UsersConfirmDialogs({
  confirm,
  closeConfirm,
  loading,
  onDelete,
  onDeactivate,
  onReactivate,
}) {
  if (!confirm.type) return null;

  const commonProps = {
    open: true,
    onClose: closeConfirm,
  };

  switch (confirm.type) {
    case 'delete':
      return (
        <ConfirmDialog
          {...commonProps}
          title="Permanently Delete User?"
          content="Are you sure you want to delete this user? This is a permanent delete (hard delete) from the database and cannot be undone."
          icon={<Iconify icon="iconamoon:trash-light" width={24} />}
          action={
            <LoadingButton
              loading={loading}
              variant="contained"
              color="error"
              fullWidth
              onClick={onDelete}
            >
              Permanently Delete
            </LoadingButton>
          }
        />
      );

    case 'deactivate':
      return (
        <ConfirmDialog
          {...commonProps}
          title="Deactivate User"
          content="Are you sure you want to deactivate this user account?"
          icon={<Iconify icon="mynaui:user-x" width={24} />}
          action={
            <LoadingButton
              loading={loading}
              variant="contained"
              color="error"
              fullWidth
              onClick={onDeactivate}
            >
              Deactivate
            </LoadingButton>
          }
        />
      );

    case 'reactivate':
      return (
        <ConfirmDialog
          {...commonProps}
          title="Reactivate User"
          content="Are you sure you want to reactivate this user account?"
          icon={<Iconify icon="mynaui:user-check" width={24} />}
          action={
            <LoadingButton
              loading={loading}
              variant="contained"
              color="primary"
              fullWidth
              onClick={onReactivate}
            >
              Reactivate
            </LoadingButton>
          }
        />
      );

    default:
      return null;
  }
}

UsersConfirmDialogs.propTypes = {
  confirm: PropTypes.object.isRequired,
  closeConfirm: PropTypes.func.isRequired,
  loading: PropTypes.bool,
  onDelete: PropTypes.func,
  onDeactivate: PropTypes.func,
  onReactivate: PropTypes.func,
};
