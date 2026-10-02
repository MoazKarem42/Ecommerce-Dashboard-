import { useState } from 'react';
import { useSnackbar } from 'notistack';
import { useDebounce } from 'src/hooks/use-debounce';
import { useViewMode } from 'src/hooks/use-view-mode';
import { queryClient } from 'src/utils/react-query';
import ProductApiEndpoints from 'src/services/product/api';
import { handleApiError } from 'src/utils/api-error';
import { useTranslate } from 'src/locales';

export function useProductsView() {
  const { t } = useTranslate();
  const { enqueueSnackbar } = useSnackbar();
  const { view, setView } = useViewMode('list');

  const [searchValue, setSearchValue] = useState('');
  const debouncedSearchValue = useDebounce(searchValue, 600);

  const [filters, setFilters] = useState({
    category: '',
    brand: '',
    minPrice: '',
    maxPrice: '',
  });

  const [sort, setSort] = useState({
    by: '',
    dir: 'asc',
  });

  const [modal, setModal] = useState({
    type: null, // 'create' | 'edit' | 'details'
    data: null,
  });

  const [confirm, setConfirm] = useState({
    type: null, // 'delete'
    data: null,
  });

  const [loading, setLoading] = useState(false);

  // ---------------- Handlers ----------------
  const openModal = (type, data = null) => setModal({ type, data });
  const closeModal = () => setModal({ type: null, data: null });

  const openConfirm = (type, data) => setConfirm({ type, data });
  const closeConfirm = () => setConfirm({ type: null, data: null });

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      category: '',
      brand: '',
      minPrice: '',
      maxPrice: '',
    });
  };

  const hasActiveFilters = Boolean(
    filters.category ||
    filters.brand ||
    filters.minPrice !== '' ||
    filters.maxPrice !== ''
  );

  // ---------------- Actions ----------------
  const deleteProductHandler = async () => {
    try {
      setLoading(true);
      const productId = confirm.data?._id || confirm.data?.id;
      await ProductApiEndpoints.deleteProduct(productId);
      enqueueSnackbar(
        t('products.toasts.deleted_success') || 'Product deleted successfully',
        { variant: 'success' }
      );
      queryClient.invalidateQueries({ queryKey: ['all-products'] });
      closeConfirm();
    } catch (error) {
      const msg = handleApiError(error);
      enqueueSnackbar(msg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return {
    t,
    view,
    setView,
    searchValue,
    setSearchValue,
    debouncedSearchValue,
    filters,
    handleFilterChange,
    handleClearFilters,
    hasActiveFilters,
    sort,
    setSort,
    modal,
    confirm,
    loading,
    openModal,
    closeModal,
    openConfirm,
    closeConfirm,
    deleteProductHandler,
  };
}

export default useProductsView;
