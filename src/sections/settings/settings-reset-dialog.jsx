import PropTypes from 'prop-types';
import ConfirmDialog from 'src/components/custom-dialog/confirm-dialog';
import LoadingButton from '@mui/lab/LoadingButton';
import Iconify from 'src/components/iconify';
import { useTranslate } from 'src/locales';

export default function SettingsResetDialog({ open, onClose, onConfirm, loading }) {
  const { t } = useTranslate();

  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      title={t('settings.reset_title') || 'Reset Store Settings to Default?'}
      content={
        t('settings.reset_content') ||
        'Are you sure you want to restore the default store information? All customized phone, email, address, and operating hours will be reset to factory defaults.'
      }
      icon={<Iconify icon="solar:restart-bold" width={24} />}
      action={
        <LoadingButton
          loading={loading}
          variant="contained"
          color="warning"
          fullWidth
          onClick={onConfirm}
        >
          {t('settings.reset_confirm') || 'Reset to Defaults'}
        </LoadingButton>
      }
    />
  );
}

SettingsResetDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
  loading: PropTypes.bool,
};
