import PropTypes from 'prop-types';
import ConfirmDialog from 'src/components/custom-dialog/confirm-dialog';
import LoadingButton from '@mui/lab/LoadingButton';
import Iconify from 'src/components/iconify';
import { useTranslate } from 'src/locales';

export default function CategoryConfirmDialogs({
  confirm,
  closeConfirm,
  loading,
  onDeleteCategory,
  onDeleteSubCategory,
}) {
  const { t } = useTranslate();

  if (!confirm.type) return null;

  const commonProps = {
    open: true,
    onClose: closeConfirm,
  };

  switch (confirm.type) {
    case 'delete_category':
      return (
        <ConfirmDialog
          {...commonProps}
          title={t('categories.delete_title') || 'Permanently Delete Category?'}
          content={
            t('categories.delete_content') ||
            'Are you sure you want to delete this category? This action is permanent and cannot be undone.'
          }
          icon={<Iconify icon="iconamoon:trash-light" width={24} />}
          action={
            <LoadingButton
              loading={loading}
              variant="contained"
              color="error"
              fullWidth
              onClick={onDeleteCategory}
            >
              {t('categories.delete_confirm') || 'Permanently Delete'}
            </LoadingButton>
          }
        />
      );

    case 'delete_sub_category':
      return (
        <ConfirmDialog
          {...commonProps}
          title={t('sub_categories.delete_title') || 'Permanently Delete Sub-Category?'}
          content={
            t('sub_categories.delete_content') ||
            'Are you sure you want to delete this sub-category? This action is permanent and cannot be undone.'
          }
          icon={<Iconify icon="iconamoon:trash-light" width={24} />}
          action={
            <LoadingButton
              loading={loading}
              variant="contained"
              color="error"
              fullWidth
              onClick={onDeleteSubCategory}
            >
              {t('sub_categories.delete_confirm') || 'Permanently Delete'}
            </LoadingButton>
          }
        />
      );

    default:
      return null;
  }
}

CategoryConfirmDialogs.propTypes = {
  confirm: PropTypes.object.isRequired,
  closeConfirm: PropTypes.func.isRequired,
  loading: PropTypes.bool,
  onDeleteCategory: PropTypes.func,
  onDeleteSubCategory: PropTypes.func,
};
