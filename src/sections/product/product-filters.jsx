import PropTypes from 'prop-types';
import Stack from '@mui/material/Stack';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Iconify from 'src/components/iconify';
import { useTranslate } from 'src/locales';

import { useMemo } from 'react';
import { useGetAllCategories } from 'src/services/category/queries';
import { useGetAllBrands } from 'src/services/brand/queries';

export default function ProductFilters({
  filters,
  onFilterChange,
  onClearFilters,
  categoriesList: propCategoriesList,
  brandsList: propBrandsList,
  hasActiveFilters = false,
}) {
  const { t } = useTranslate();

  const categoriesQuery = useGetAllCategories({ limit: 100 }, !propCategoriesList);
  const brandsQuery = useGetAllBrands({ limit: 100 }, !propBrandsList);

  const categoriesList = useMemo(() => {
    if (propCategoriesList && propCategoriesList.length > 0) return propCategoriesList;
    const raw = categoriesQuery?.data;
    return Array.isArray(raw?.data) ? raw.data : Array.isArray(raw) ? raw : [];
  }, [propCategoriesList, categoriesQuery?.data]);

  const brandsList = useMemo(() => {
    if (propBrandsList && propBrandsList.length > 0) return propBrandsList;
    const raw = brandsQuery?.data;
    return Array.isArray(raw?.data) ? raw.data : Array.isArray(raw) ? raw : [];
  }, [propBrandsList, brandsQuery?.data]);

  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={2}
      alignItems={{ xs: 'stretch', sm: 'center' }}
      flexWrap="wrap"
      sx={{ mb: 3 }}
    >
      {/* Category Filter */}
      <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 180 } }}>
        <InputLabel>{t('products.filters.filter_by_category') || 'Filter by Category'}</InputLabel>
        <Select
          value={filters.category || ''}
          label={t('products.filters.filter_by_category') || 'Filter by Category'}
          onChange={(e) => onFilterChange('category', e.target.value)}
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

      {/* Brand Filter */}
      <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 180 } }}>
        <InputLabel>{t('products.filters.filter_by_brand') || 'Filter by Brand'}</InputLabel>
        <Select
          value={filters.brand || ''}
          label={t('products.filters.filter_by_brand') || 'Filter by Brand'}
          onChange={(e) => onFilterChange('brand', e.target.value)}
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

      {/* Min Price */}
      <TextField
        size="small"
        type="number"
        label={t('products.filters.min_price') || 'Min Price'}
        value={filters.minPrice}
        onChange={(e) => onFilterChange('minPrice', e.target.value)}
        sx={{ width: { xs: '100%', sm: 130 } }}
        inputProps={{ min: 0 }}
      />

      {/* Max Price */}
      <TextField
        size="small"
        type="number"
        label={t('products.filters.max_price') || 'Max Price'}
        value={filters.maxPrice}
        onChange={(e) => onFilterChange('maxPrice', e.target.value)}
        sx={{ width: { xs: '100%', sm: 130 } }}
        inputProps={{ min: 0 }}
      />

      {/* Clear Filters Button */}
      {hasActiveFilters && (
        <Button
          color="error"
          variant="text"
          size="small"
          startIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
          onClick={onClearFilters}
          sx={{ height: 40 }}
        >
          {t('products.filters.clear_filters') || 'Clear Filters'}
        </Button>
      )}
    </Stack>
  );
}

ProductFilters.propTypes = {
  filters: PropTypes.object.isRequired,
  onFilterChange: PropTypes.func.isRequired,
  onClearFilters: PropTypes.func.isRequired,
  categoriesList: PropTypes.array,
  brandsList: PropTypes.array,
  hasActiveFilters: PropTypes.bool,
};
