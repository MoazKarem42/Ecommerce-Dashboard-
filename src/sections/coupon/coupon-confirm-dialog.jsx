import PropTypes from 'prop-types';

import LoadingButton from '@mui/lab/LoadingButton';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';
import ConfirmDialog from 'src/components/custom-dialog/confirm-dialog';

export default function CouponConfirmDialog({
  confirm,
  closeConfirm,
  loading,
  onDelete,
}) {
  const { t } = useTranslate();

  if (!confirm?.type) return null;

  const commonProps = {
    open: true,
    onClose: closeConfirm,
  };

  switch (confirm.type) {
    case 'delete':
      return (
        <ConfirmDialog
          {...commonProps}
          title={t('coupons.dialogs.delete_title') || 'Permanently Delete Coupon?'}
          content={
            t('coupons.dialogs.delete_content') ||
            'Are you sure you want to permanently delete this coupon? Customers whose carts currently have this coupon applied will lose the discount when their cart is recalculated. This action cannot be undone.'
          }
          icon={<Iconify icon="iconamoon:trash-light" width={24} />}
          action={
            <LoadingButton
              loading={loading}
              variant="contained"
              color="error"
              fullWidth
              onClick={onDelete}
            >
              {t('coupons.dialogs.delete_confirm') || 'Permanently Delete'}
            </LoadingButton>
          }
        />
      );

    default:
      return null;
  }
}

CouponConfirmDialog.propTypes = {
  confirm: PropTypes.object.isRequired,
  closeConfirm: PropTypes.func.isRequired,
  loading: PropTypes.bool,
  onDelete: PropTypes.func,
};
