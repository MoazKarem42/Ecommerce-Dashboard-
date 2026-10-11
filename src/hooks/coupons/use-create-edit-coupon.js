import * as Yup from 'yup';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useMemo, useState, useEffect, useCallback } from 'react';

import { queryClient } from 'src/utils/react-query';
import { handleApiError } from 'src/utils/api-error';
import {
  fromIsoToLocalDate,
  toEndOfDayIsoString,
  isDuplicateKeyError,
} from 'src/utils/coupon';

import { useTranslate } from 'src/locales';
import CouponApiEndpoints from 'src/services/coupon/api';

export default function useCreateEditCoupon({ handleClose, open, data }) {
  const { t } = useTranslate();
  const { enqueueSnackbar } = useSnackbar();

  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [initialData, setInitialData] = useState(null);

  const couponId = data?._id || data?.id;
  const isEdit = Boolean(couponId);

  // Validation Schema
  const CouponSchema = useMemo(
    () =>
      Yup.object().shape({
        name: Yup.string()
          .trim()
          .required(t('coupons.validation.name_required') || 'Coupon name is required')
          .min(2, t('coupons.validation.name_min') || 'Name must be at least 2 characters')
          .max(50, t('coupons.validation.name_max') || 'Name must be less than 50 characters'),
        discount: Yup.number()
          .typeError(t('coupons.validation.discount_number') || 'Discount must be a valid number')
          .required(t('coupons.validation.discount_required') || 'Discount is required')
          .min(0, t('coupons.validation.discount_min') || 'Discount must be between 0 and 100')
          .max(100, t('coupons.validation.discount_max') || 'Discount must be between 0 and 100'),
        expire: Yup.mixed()
          .required(t('coupons.validation.expire_required') || 'Expiry date is required')
          .test(
            'is-valid-date',
            t('coupons.validation.expire_required') || 'Expiry date is required',
            (value) => {
              if (!value) return false;
              const d = new Date(value);
              return !Number.isNaN(d.getTime());
            }
          )
          .test(
            'is-future',
            t('coupons.validation.expire_future') || 'Expiry date must be in the future',
            (value) => {
              if (!value) return false;
              const d = new Date(value);
              if (Number.isNaN(d.getTime())) return false;
              // Setting to 23:59:59.999 local ensures picking today means valid through the day
              d.setHours(23, 59, 59, 999);
              return d > new Date();
            }
          ),
      }),
    [t]
  );

  const methods = useForm({
    resolver: yupResolver(CouponSchema),
    defaultValues: {
      name: '',
      discount: '',
      expire: null,
    },
  });

  const {
    handleSubmit,
    reset,
    setError,
    control,
    setValue,
    formState: { errors },
  } = methods;

  // Prefill or fetch coupon details
  const initializeForm = useCallback(
    async (coupon) => {
      setErrorMsg('');
      if (!coupon) {
        setInitialData(null);
        reset({
          name: '',
          discount: '',
          expire: null,
        });
        return;
      }

      // Check if we already have the full coupon object
      if (coupon.name && coupon.expire !== undefined && coupon.discount !== undefined) {
        setInitialData(coupon);
        reset({
          name: coupon.name || '',
          discount: coupon.discount ?? '',
          expire: fromIsoToLocalDate(coupon.expire),
        });
        return;
      }

      // Direct URL or incomplete object: fetch from backend
      const targetId = coupon._id || coupon.id;
      if (targetId) {
        try {
          setFetchLoading(true);
          const response = await CouponApiEndpoints.getCouponById(targetId);
          const fetchedCoupon = response?.data || response;
          setInitialData(fetchedCoupon);
          reset({
            name: fetchedCoupon.name || '',
            discount: fetchedCoupon.discount ?? '',
            expire: fromIsoToLocalDate(fetchedCoupon.expire),
          });
        } catch (err) {
          const msg = handleApiError(err);
          setErrorMsg(msg);
          enqueueSnackbar(msg, { variant: 'error' });
        } finally {
          setFetchLoading(false);
        }
      }
    },
    [reset, enqueueSnackbar]
  );

  useEffect(() => {
    if (open) {
      initializeForm(data);
    }
  }, [open, data, initializeForm]);

  // Form submission
  const onSubmit = handleSubmit(async (formValues) => {
    setLoading(true);
    setErrorMsg('');

    const formattedName = formValues.name.trim().toUpperCase();

    // ----------------- EDIT MODE -----------------
    if (isEdit && couponId) {
      const changedFields = {};

      if (initialData?.name && formattedName !== initialData.name.toUpperCase()) {
        changedFields.name = formattedName;
      }

      const formattedDiscount = Number(formValues.discount);
      if (initialData?.discount !== undefined && formattedDiscount !== Number(initialData.discount)) {
        changedFields.discount = formattedDiscount;
      }

      const newExpireIso = toEndOfDayIsoString(formValues.expire);
      if (newExpireIso && initialData?.expire) {
        const origDate = new Date(initialData.expire);
        const newDate = new Date(newExpireIso);
        // Compare calendar dates (end-of-day timestamp)
        if (origDate.getTime() !== newDate.getTime()) {
          changedFields.expire = newExpireIso;
        }
      } else if (newExpireIso) {
        changedFields.expire = newExpireIso;
      }

      // If no fields changed, simply close without extra request
      if (Object.keys(changedFields).length === 0) {
        setLoading(false);
        enqueueSnackbar(t('coupons.toasts.no_changes') || 'No changes were made', {
          variant: 'info',
        });
        handleClose();
        return;
      }

      // Pre-check duplicate name against cached list as best effort
      if (changedFields.name) {
        const cachedQueries = queryClient.getQueriesData({ queryKey: ['all-coupons'] });
        const isDuplicate = cachedQueries.some(([, queryRes]) => {
          let list = [];
          if (Array.isArray(queryRes?.data)) {
            list = queryRes.data;
          } else if (Array.isArray(queryRes)) {
            list = queryRes;
          }
          return list.some(
            (c) =>
              c._id !== couponId &&
              c.id !== couponId &&
              c.name?.toUpperCase() === changedFields.name
          );
        });

        if (isDuplicate) {
          const duplicateMsg =
            t('coupons.errors.duplicate_name') || 'A coupon with this name already exists';
          setError('name', { type: 'manual', message: duplicateMsg });
          setErrorMsg(duplicateMsg);
          setLoading(false);
          return;
        }
      }

      try {
        await CouponApiEndpoints.updateCoupon(couponId, changedFields);
        enqueueSnackbar(
          t('coupons.toasts.updated_success') || 'Coupon updated successfully',
          { variant: 'success' }
        );
        queryClient.invalidateQueries({ queryKey: ['all-coupons'] });
        queryClient.invalidateQueries({ queryKey: ['coupon-details', couponId] });
        handleClose();
      } catch (error) {
        handleErrorResponse(error);
      } finally {
        setLoading(false);
      }
      return;
    }

    // ----------------- CREATE MODE -----------------
    const payload = {
      name: formattedName,
      discount: Number(formValues.discount),
      expire: toEndOfDayIsoString(formValues.expire),
    };

    try {
      await CouponApiEndpoints.createCoupon(payload);
      enqueueSnackbar(
        t('coupons.toasts.created_success') || 'Coupon created successfully',
        { variant: 'success' }
      );
      queryClient.invalidateQueries({ queryKey: ['all-coupons'] });
      handleClose();
    } catch (error) {
      handleErrorResponse(error);
    } finally {
      setLoading(false);
    }
  });

  // Centralized error handler
  const handleErrorResponse = (error) => {
    const rawMsg = error?.response?.data?.message || error?.message || '';
    const status = error?.response?.status;

    // Detect MongoDB duplicate key error or 409 conflict
    if (isDuplicateKeyError(error) || status === 409 || (typeof rawMsg === 'string' && rawMsg.toLowerCase().includes('already exist'))) {
      const friendlyMsg =
        t('coupons.errors.duplicate_name') || 'A coupon with this name already exists';
      setError('name', { type: 'manual', message: friendlyMsg });
      setErrorMsg(friendlyMsg);
      enqueueSnackbar(friendlyMsg, { variant: 'error' });
      return;
    }

    // Map backend validation errors or show exact message
    const msg = handleApiError(error, setError);
    setErrorMsg(msg);
    enqueueSnackbar(msg, { variant: 'error' });
  };

  return {
    t,
    isEdit,
    loading,
    fetchLoading,
    errorMsg,
    methods,
    control,
    errors,
    setValue,
    onSubmit,
  };
}
