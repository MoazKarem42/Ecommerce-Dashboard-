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
import { useGetAllBrands } from 'src/services/brand/queries';

export default function ProductFilterPopup({
  open,
  handleClose,
  filters,
  onFilterChange,
  onClearFilters,
  hasActiveFilters = false,
}) {
  const { t } = useTranslate();

  const categoriesQuery = useGetAllCategories({ limit: 100 }, open);
  const brandsQuery = useGetAllBrands({ limit: 100 }, open);

  const categoriesList = useMemo(() => {
    const raw = categoriesQuery?.data;
    return Array.isArray(raw?.data) ? raw.data : Array.isArray(raw) ? raw : [];
  }, [categoriesQuery?.data]);

  const brandsList = useMemo(() => {
    const raw = brandsQuery?.data;
    return Array.isArray(raw?.data) ? raw.data : Array.isArray(raw) ? raw : [];
  }, [brandsQuery?.data]);

  const categoryOptions = useMemo(
    () => [
      { value: '', label: t('products.filters.all_categories') || 'All Categories' },
      ...categoriesList.map((cat) => ({
        value: cat._id || cat.id,
        label: cat.name,
      })),
    ],
    [categoriesList, t]
  );

  const brandOptions = useMemo(
    () => [
      { value: '', label: t('products.filters.all_brands') || 'All Brands' },
      ...brandsList.map((b) => ({
        value: b._id || b.id,
        label: b.name,
      })),
    ],
    [brandsList, t]
  );

  const methods = useForm({
    defaultValues: {
      category: filters?.category || '',
      brand: filters?.brand || '',
    },
  });

  const { reset, handleSubmit } = methods;

  useEffect(() => {
    if (open) {
      reset({
        category: filters?.category || '',
        brand: filters?.brand || '',
      });
    }
  }, [open, filters, reset]);

  const onSubmit = handleSubmit((formValues) => {
    onFilterChange?.('category', formValues.category || '');
    onFilterChange?.('brand', formValues.brand || '');
    handleClose();
  });

  const handleClearAll = () => {
    reset({
      category: '',
      brand: '',
    });
    onClearFilters?.();
    handleClose();
  };

  const hasDraftOrActiveFilters = Boolean(
    filters?.category || filters?.brand || hasActiveFilters
  );

  return (
    <PopupModal
      width="large"
      title={t('products.filters.title') || 'Filter Products'}
      handleClose={handleClose}
      open={open}
      replacedWithCloseBtn={
        hasDraftOrActiveFilters ? (
          <Typography
            onClick={handleClearAll}
            color="error.main"
            variant="body2"
            sx={{ cursor: 'pointer', fontWeight: 600 }}
          >
            {t('products.filters.clear_filters') || 'Clear All'}
          </Typography>
        ) : null
      }
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2} mt={1}>
          <RHFSelect
            name="category"
            label={t('products.filters.filter_by_category') || 'Category'}
            placeholder={t('products.filters.all_categories') || 'Select Category'}
            options={categoryOptions}
            noSearch
          />

          <RHFSelect
            name="brand"
            label={t('products.filters.filter_by_brand') || 'Brand'}
            placeholder={t('products.filters.all_brands') || 'Select Brand'}
            options={brandOptions}
            noSearch
          />
        </Stack>

        <Stack direction="row" gap={2} my={3} pt={4} justifyContent="end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('common.cancel') || 'Cancel'}
          </Button>
          <Button variant="contained" type="submit">
            {t('products.filters.apply_filters') || 'Apply Filter'}
          </Button>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
}

ProductFilterPopup.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  filters: PropTypes.object,
  onFilterChange: PropTypes.func.isRequired,
  onClearFilters: PropTypes.func.isRequired,
  hasActiveFilters: PropTypes.bool,
};
