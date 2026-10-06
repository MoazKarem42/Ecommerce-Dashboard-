import { useState } from 'react';
import { useSnackbar } from 'notistack';
import { useDebounce } from 'src/hooks/use-debounce';
import { useViewMode } from 'src/hooks/use-view-mode';
import { queryClient } from 'src/utils/react-query';
import AboutApiEndpoints from 'src/services/about/api';
import { handleApiError } from 'src/utils/api-error';
import { useTranslate } from 'src/locales';

export function useAboutView() {
  const { t } = useTranslate();
  const { enqueueSnackbar } = useSnackbar();
  const { view, setView } = useViewMode('list');
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearchValue = useDebounce(searchValue, 600);

  const [sort, setSort] = useState({
    by: '',
    dir: 'asc',
  });

  const [modal, setModal] = useState({
    type: null, // 'create' | 'edit' | 'details' | 'batch'
    data: null,
  });

  const [confirm, setConfirm] = useState({
    type: null, // 'delete'
    data: null,
  });

  const [loading, setLoading] = useState(false);

  // ---------------- handlers ----------------
  const openModal = (type, data = null) => setModal({ type, data });
  const closeModal = () => setModal({ type: null, data: null });

  const openConfirm = (type, data) => setConfirm({ type, data });
  const closeConfirm = () => setConfirm({ type: null, data: null });

  // ---------------- actions ----------------
  const deleteAboutHandler = async () => {
    try {
      setLoading(true);
      const aboutId = confirm.data?._id || confirm.data?.id;
      await AboutApiEndpoints.deleteAbout(aboutId);
      enqueueSnackbar(
        t('about.toasts.deleted_success') || 'About document deleted successfully',
        { variant: 'success' }
      );
      queryClient.invalidateQueries({ queryKey: ['all-about'] });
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
    searchValue,
    debouncedSearchValue,
    sort,
    modal,
    confirm,
    loading,

    setView,
    setSearchValue,
    setSort,

    openModal,
    closeModal,
    openConfirm,
    closeConfirm,

    deleteAboutHandler,
  };
}

export default useAboutView;
