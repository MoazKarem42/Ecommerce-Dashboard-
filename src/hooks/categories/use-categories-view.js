import { useState, useCallback } from 'react';
import { useSnackbar } from 'notistack';
import { useDebounce } from 'src/hooks/use-debounce';
import { useViewMode } from 'src/hooks/use-view-mode';
import { queryClient } from 'src/utils/react-query';
import CategoryApiEndpoints from 'src/services/category/api';
import SubCategoryApiEndpoints from 'src/services/sub-category/api';
import { handleApiError } from 'src/utils/api-error';
import { useTranslate } from 'src/locales';

export function useCategoriesView() {
  const { t } = useTranslate();
  const { enqueueSnackbar } = useSnackbar();

  // Tab state: 'categories' | 'sub_categories'
  const [currentTab, setCurrentTab] = useState('categories');

  // View mode for categories: 'list' | 'grid'
  const { view, setView } = useViewMode('list');

  // Search
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearchValue = useDebounce(searchValue, 600);

  // Sub-category filter by category ID
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('');

  // Modals & Confirm dialogs
  const [modal, setModal] = useState({
    type: null, // 'create_category' | 'edit_category' | 'details_category' | 'create_sub_category' | 'edit_sub_category' | 'details_sub_category'
    data: null,
  });

  const [confirm, setConfirm] = useState({
    type: null, // 'delete_category' | 'delete_sub_category'
    data: null,
  });

  const [loading, setLoading] = useState(false);

  // ---------------- Handlers ----------------
  const handleChangeTab = useCallback((event, newValue) => {
    setCurrentTab(newValue);
    setSearchValue('');
  }, []);

  const openModal = (type, data = null) => setModal({ type, data });
  const closeModal = () => setModal({ type: null, data: null });

  const openConfirm = (type, data) => setConfirm({ type, data });
  const closeConfirm = () => setConfirm({ type: null, data: null });

  // Quick action: view sub-categories of a specific category
  const handleViewSubCategories = useCallback((category) => {
    setSelectedCategoryFilter(category._id || category.id);
    setCurrentTab('sub_categories');
  }, []);

  // ---------------- Actions ----------------
  const deleteCategoryHandler = async () => {
    try {
      setLoading(true);
      const categoryId = confirm.data._id || confirm.data.id;
      await CategoryApiEndpoints.deleteCategory(categoryId);
      enqueueSnackbar(
        t('categories.toasts.deleted_success') || 'Category deleted successfully',
        { variant: 'success' }
      );
      queryClient.invalidateQueries({ queryKey: ['all-categories'] });
      closeConfirm();
    } catch (error) {
      const msg = handleApiError(error);
      enqueueSnackbar(msg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const deleteSubCategoryHandler = async () => {
    try {
      setLoading(true);
      const subCategoryId = confirm.data._id || confirm.data.id;
      await SubCategoryApiEndpoints.deleteSubCategory(subCategoryId);
      enqueueSnackbar(
        t('sub_categories.toasts.deleted_success') || 'Sub-category deleted successfully',
        { variant: 'success' }
      );
      queryClient.invalidateQueries({ queryKey: ['all-sub-categories'] });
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
    currentTab,
    setCurrentTab,
    handleChangeTab,
    view,
    setView,
    searchValue,
    setSearchValue,
    debouncedSearchValue,
    selectedCategoryFilter,
    setSelectedCategoryFilter,
    modal,
    confirm,
    loading,

    openModal,
    closeModal,
    openConfirm,
    closeConfirm,
    handleViewSubCategories,

    deleteCategoryHandler,
    deleteSubCategoryHandler,
  };
}

export default useCategoriesView;
