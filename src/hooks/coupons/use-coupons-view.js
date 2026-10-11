import { useSnackbar } from 'notistack';
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

import { useDebounce } from 'src/hooks/use-debounce';

import { queryClient } from 'src/utils/react-query';
import { handleApiError } from 'src/utils/api-error';

import { useTranslate } from 'src/locales';
import CouponApiEndpoints from 'src/services/coupon/api';

export default function useCouponsView() {
  const { t } = useTranslate();
  const { enqueueSnackbar } = useSnackbar();
  const { id: routeCouponId } = useParams();

  const [searchValue, setSearchValue] = useState('');
  const debouncedSearchValue = useDebounce(searchValue, 600);

  const [modal, setModal] = useState({
    type: null, // 'create' | 'edit'
    data: null,
  });

  const [confirm, setConfirm] = useState({
    type: null, // 'delete'
    data: null,
  });

  const [loading, setLoading] = useState(false);

  // If page was accessed directly via /coupons/:id, open the edit modal
  useEffect(() => {
    if (routeCouponId) {
      setModal({ type: 'edit', data: { _id: routeCouponId } });
    }
  }, [routeCouponId]);

  // ---------------- Handlers ----------------
  const openModal = (type, data = null) => setModal({ type, data });
  const closeModal = () => setModal({ type: null, data: null });

  const openConfirm = (type, data) => setConfirm({ type, data });
  const closeConfirm = () => setConfirm({ type: null, data: null });

  // ---------------- Actions ----------------
  const deleteCouponHandler = async () => {
    try {
      setLoading(true);
      const couponId = confirm.data?._id || confirm.data?.id;
      if (!couponId) return;

      await CouponApiEndpoints.deleteCoupon(couponId);
      enqueueSnackbar(t('coupons.toasts.deleted_success') || 'Coupon deleted successfully', {
        variant: 'success',
      });
      queryClient.invalidateQueries({ queryKey: ['all-coupons'] });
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
    searchValue,
    debouncedSearchValue,
    modal,
    confirm,
    loading,

    setSearchValue,
    openModal,
    closeModal,
    openConfirm,
    closeConfirm,
    deleteCouponHandler,
  };
}
