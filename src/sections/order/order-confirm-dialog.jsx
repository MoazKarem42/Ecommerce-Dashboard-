import PropTypes from 'prop-types';
import ConfirmDialog from 'src/components/custom-dialog/confirm-dialog';
import LoadingButton from '@mui/lab/LoadingButton';
import Iconify from 'src/components/iconify';
import { useTranslate } from 'src/locales';

export default function OrderConfirmDialogs({
  confirm,
  closeConfirm,
  loading,
  onDeliver,
  onCancel,
}) {
  const { t } = useTranslate();

  if (!confirm.type) return null;

  const commonProps = {
    open: true,
    onClose: closeConfirm,
  };

  switch (confirm.type) {
    case 'deliver':
      return (
        <ConfirmDialog
          {...commonProps}
          title={t('orders.deliver_title') || 'Mark Order as Delivered?'}
          content={
            t('orders.deliver_content') ||
            'Are you sure you want to mark this order as delivered? For cash orders, this also confirms payment has been received.'
          }
          icon={<Iconify icon="solar:check-circle-bold" width={28} sx={{ color: 'success.main' }} />}
          action={
            <LoadingButton
              loading={loading}
              variant="contained"
              color="success"
              fullWidth
              onClick={onDeliver}
            >
              {t('orders.deliver_confirm') || 'Mark as Delivered'}
            </LoadingButton>
          }
        />
      );

    case 'cancel':
      return (
        <ConfirmDialog
          {...commonProps}
          title={t('orders.cancel_title') || 'Cancel Order?'}
          content={
            t('orders.cancel_content') ||
            'Are you sure you want to cancel this order? This action cannot be reversed.'
          }
          icon={<Iconify icon="solar:close-circle-bold" width={28} sx={{ color: 'error.main' }} />}
          action={
            <LoadingButton
              loading={loading}
              variant="contained"
              color="error"
              fullWidth
              onClick={onCancel}
            >
              {t('orders.cancel_confirm') || 'Cancel Order'}
            </LoadingButton>
          }
        />
      );

    default:
      return null;
  }
}

OrderConfirmDialogs.propTypes = {
  confirm: PropTypes.object.isRequired,
  closeConfirm: PropTypes.func.isRequired,
  loading: PropTypes.bool,
  onDeliver: PropTypes.func,
  onCancel: PropTypes.func,
};
