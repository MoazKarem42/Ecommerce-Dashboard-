import PropTypes from 'prop-types';
import { useMemo, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFSelect } from 'src/components/hook-form';
import { useTranslate } from 'src/locales';
import { useGetAllCategories } from 'src/services/category/queries';

export default function CategoryFilterPopup({
  open,
  handleClose,
  selectedCategory,
  onFilterChange,
  onClearFilter,
}) {
  const { t } = useTranslate();

  const categoriesQuery = useGetAllCategories({ limit: 100 }, open);

  const categoriesList = useMemo(() => {
    const raw = categoriesQuery?.data;
    return Array.isArray(raw?.data) ? raw.data : Array.isArray(raw) ? raw : [];
  }, [categoriesQuery?.data]);

  const categoryOptions = useMemo(
    () => [
      { value: '', label: t('sub_categories.all_categories') || 'All Categories' },
      ...categoriesList.map((cat) => ({
        value: cat._id || cat.id,
        label: cat.name,
      })),
    ],
    [categoriesList, t]
  );

  const methods = useForm({
    defaultValues: {
      category: selectedCategory || '',
    },
  });

  const { reset, handleSubmit } = methods;

  useEffect(() => {
    if (open) {
      reset({
        category: selectedCategory || '',
      });
    }
  }, [open, selectedCategory, reset]);

  const onSubmit = handleSubmit((formValues) => {
    onFilterChange?.(formValues.category || '');
    handleClose();
  });

  const handleClearAll = () => {
    reset({
      category: '',
    });
    onClearFilter?.();
    handleClose();
  };

  const hasActiveFilter = Boolean(selectedCategory);

  return (
    <PopupModal
      width="large"
      title={t('sub_categories.filter_popup.title') || t('categories.filters.title') || 'Filter Sub-Categories'}
      handleClose={handleClose}
      open={open}
      replacedWithCloseBtn={
        hasActiveFilter ? (
          <Typography
            onClick={handleClearAll}
            color="error.main"
            variant="body2"
            sx={{ cursor: 'pointer', fontWeight: 600 }}
          >
            {t('common.clear_all') || 'Clear All'}
          </Typography>
        ) : null
      }
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2} mt={1}>
          <RHFSelect
            name="category"
            label={t('sub_categories.filter_by_category') || 'Parent Category'}
            placeholder={t('sub_categories.all_categories') || 'Select Category'}
            options={categoryOptions}
            noSearch
          />
        </Stack>

        <Stack direction="row" gap={2} my={3} pt={4} justifyContent="end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('common.cancel') || 'Cancel'}
          </Button>
          <Button variant="contained" type="submit">
            {t('common.apply') || 'Apply Filter'}
          </Button>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
}

CategoryFilterPopup.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  selectedCategory: PropTypes.string,
  onFilterChange: PropTypes.func.isRequired,
  onClearFilter: PropTypes.func.isRequired,
};
