import PropTypes from 'prop-types';
import ConfirmDialog from 'src/components/custom-dialog/confirm-dialog';
import LoadingButton from '@mui/lab/LoadingButton';
import Iconify from 'src/components/iconify';
import { useTranslate } from 'src/locales';

export default function BrandsConfirmDialogs({
  confirm,
  closeConfirm,
  loading,
  onDelete,
}) {
  const { t } = useTranslate();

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
          title={t('brands.delete_title') || 'Permanently Delete Brand?'}
          content={
            t('brands.delete_content') ||
            'Are you sure you want to delete this brand? This action is permanent and cannot be undone.'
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
              {t('brands.delete_confirm') || 'Permanently Delete'}
            </LoadingButton>
          }
        />
      );

    default:
      return null;
  }
}

BrandsConfirmDialogs.propTypes = {
  confirm: PropTypes.object.isRequired,
  closeConfirm: PropTypes.func.isRequired,
  loading: PropTypes.bool,
  onDelete: PropTypes.func,
};
