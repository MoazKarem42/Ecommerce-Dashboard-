import PropTypes from 'prop-types';
import { useState, useMemo, useEffect } from 'react';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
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

  // Local draft state for filters
  const [localFilters, setLocalFilters] = useState({
    category: filters?.category || '',
    brand: filters?.brand || '',
    minPrice: filters?.minPrice ?? '',
    maxPrice: filters?.maxPrice ?? '',
  });

  // Synchronize when popup opens
  useEffect(() => {
    if (open) {
      setLocalFilters({
        category: filters?.category || '',
        brand: filters?.brand || '',
        minPrice: filters?.minPrice ?? '',
        maxPrice: filters?.maxPrice ?? '',
      });
    }
  }, [open, filters]);

  const handleChange = (key, value) => {
    setLocalFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleApply = () => {
    Object.entries(localFilters).forEach(([key, val]) => {
      onFilterChange?.(key, val);
    });
    handleClose();
  };

  const handleClearAll = () => {
    setLocalFilters({
      category: '',
      brand: '',
      minPrice: '',
      maxPrice: '',
    });
    onClearFilters?.();
    handleClose();
  };

  const hasDraftOrActiveFilters = Boolean(
    localFilters.category ||
    localFilters.brand ||
    localFilters.minPrice !== '' ||
    localFilters.maxPrice !== '' ||
    hasActiveFilters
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
      <Grid container spacing={2.5} sx={{ mt: 0.5 }}>
        {/* Category Filter */}
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth size="medium">
            <InputLabel>{t('products.filters.filter_by_category') || 'Filter by Category'}</InputLabel>
            <Select
              value={localFilters.category}
              label={t('products.filters.filter_by_category') || 'Filter by Category'}
              onChange={(e) => handleChange('category', e.target.value)}
            >
              <MenuItem value="">
                <em>{t('products.filters.all_categories') || 'All Categories'}</em>
              </MenuItem>
              {categoriesList.map((cat) => (
                <MenuItem key={cat._id || cat.id} value={cat._id || cat.id}>
                  {cat.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        {/* Brand Filter */}
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth size="medium">
            <InputLabel>{t('products.filters.filter_by_brand') || 'Filter by Brand'}</InputLabel>
            <Select
              value={localFilters.brand}
              label={t('products.filters.filter_by_brand') || 'Filter by Brand'}
              onChange={(e) => handleChange('brand', e.target.value)}
            >
              <MenuItem value="">
                <em>{t('products.filters.all_brands') || 'All Brands'}</em>
              </MenuItem>
              {brandsList.map((b) => (
                <MenuItem key={b._id || b.id} value={b._id || b.id}>
                  {b.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        {/* Min Price */}
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            type="number"
            label={t('products.filters.min_price') || 'Min Price'}
            value={localFilters.minPrice}
            onChange={(e) => handleChange('minPrice', e.target.value)}
            inputProps={{ min: 0 }}
          />
        </Grid>

        {/* Max Price */}
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            type="number"
            label={t('products.filters.max_price') || 'Max Price'}
            value={localFilters.maxPrice}
            onChange={(e) => handleChange('maxPrice', e.target.value)}
            inputProps={{ min: 0 }}
          />
        </Grid>
      </Grid>

      {/* Action Buttons */}
      <Stack direction="row" gap={2} my={3} pt={2} justifyContent="flex-end">
        <Button onClick={handleClose} variant="outlined" color="inherit">
          {t('common.cancel') || 'Cancel'}
        </Button>
        <Button onClick={handleApply} variant="contained" color="primary">
          {t('products.filters.apply_filters') || 'Apply Filter'}
        </Button>
      </Stack>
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
