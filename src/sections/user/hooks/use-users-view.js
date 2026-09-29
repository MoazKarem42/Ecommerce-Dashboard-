import { useState } from 'react';
import { useSnackbar } from 'notistack';
import { useDebounce } from 'src/hooks/use-debounce';
import { useViewMode } from 'src/hooks/use-view-mode';
import { queryClient } from 'src/utils/react-query';
import UserApiEndpoints from 'src/services/user/api';
import { handleApiError } from 'src/utils/api-error';

export function useUsersView() {
  const { enqueueSnackbar } = useSnackbar();
  const { view, setView } = useViewMode('list');
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearchValue = useDebounce(searchValue, 600);

  const [filters, setFilters] = useState({
    role: '',
    isActive: '',
  });

  const [sort, setSort] = useState({
    by: '',
    dir: 'asc',
  });

  const [modal, setModal] = useState({
    type: null, // 'edit' | 'details'
    data: null,
  });

  const [confirm, setConfirm] = useState({
    type: null, // 'delete' | 'deactivate' | 'reactivate'
    data: null,
  });

  const [loading, setLoading] = useState(false);

  // ---------------- handlers ----------------
  const openModal = (type, data = null) => setModal({ type, data });
  const closeModal = () => setModal({ type: null, data: null });

  const openConfirm = (type, data) => setConfirm({ type, data });
  const closeConfirm = () => setConfirm({ type: null, data: null });

  const updateFilters = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      role: '',
      isActive: '',
    });
  };

  // ---------------- actions ----------------
  const deleteUserHandler = async () => {
    try {
      setLoading(true);
      const userId = confirm.data._id || confirm.data.id;
      await UserApiEndpoints.deleteUser(userId);
      enqueueSnackbar('User deleted successfully', { variant: 'success' });
      queryClient.invalidateQueries({ queryKey: ['all-users'] });
      closeConfirm();
    } catch (error) {
      const msg = handleApiError(error);
      enqueueSnackbar(msg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const deactivateUserHandler = async () => {
    try {
      setLoading(true);
      const userId = confirm.data._id || confirm.data.id;
      await UserApiEndpoints.updateUserStatus(userId, false);
      enqueueSnackbar('User deactivated successfully', { variant: 'success' });
      queryClient.invalidateQueries({ queryKey: ['all-users'] });
      closeConfirm();
    } catch (error) {
      const msg = handleApiError(error);
      enqueueSnackbar(msg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const reactivateUserHandler = async (user) => {
    try {
      setLoading(true);
      const userId = user._id || user.id;
      await UserApiEndpoints.updateUserStatus(userId, true);
      enqueueSnackbar('User reactivated successfully', { variant: 'success' });
      closeConfirm();
      queryClient.invalidateQueries({ queryKey: ['all-users'] });
    } catch (error) {
      const msg = handleApiError(error);
      enqueueSnackbar(msg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return {
    view,
    searchValue,
    debouncedSearchValue,
    sort,
    modal,
    confirm,
    loading,
    filters,

    setView,
    setSearchValue,
    setSort,

    openModal,
    closeModal,
    openConfirm,
    closeConfirm,
    updateFilters,
    handleClearFilters,

    deleteUserHandler,
    deactivateUserHandler,
    reactivateUserHandler,
  };
}