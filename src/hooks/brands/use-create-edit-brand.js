import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';
import { useSnackbar } from 'notistack';
import { useEffect, useMemo, useState, useCallback } from 'react';

import BrandApiEndpoints from 'src/services/brand/api';
import { queryClient } from 'src/utils/react-query';
import { handleApiError } from 'src/utils/api-error';
import { useTranslate } from 'src/locales';

export default function useCreateEditBrand({ handleClose, open, data }) {
  const { t } = useTranslate();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const { enqueueSnackbar } = useSnackbar();

  const isEdit = Boolean(data && (data._id || data.id));

  const BrandSchema = useMemo(
    () =>
      Yup.object().shape({
        name: Yup.string()
          .trim()
          .required(t('brands.validation.name_required') || 'Brand name is required')
          .min(2, t('brands.validation.name_min') || 'Brand name must be at least 2 characters')
          .max(50, t('brands.validation.name_max') || 'Brand name cannot exceed 50 characters'),
        image: Yup.mixed().nullable(),
      }),
    [t]
  );

  const methods = useForm({
    resolver: yupResolver(BrandSchema),
    defaultValues: {
      name: '',
      image: null,
    },
  });

  const {
    handleSubmit,
    reset,
    setValue,
    watch,
    setError,
    formState: { errors },
  } = methods;

  const currentImage = watch('image');

  useEffect(() => {
    if (open) {
      setErrorMsg('');
      if (data && (data._id || data.id)) {
        reset({
          name: data.name || '',
          image: data.image || null,
        });
      } else {
        reset({
          name: '',
          image: null,
        });
      }
    }
  }, [open, data, reset]);

  const handleDrop = useCallback(
    (acceptedFiles) => {
      const file = acceptedFiles[0];
      if (file) {
        const newFile = Object.assign(file, {
          preview: URL.createObjectURL(file),
        });
        setValue('image', newFile, { shouldValidate: true });
      }
    },
    [setValue]
  );

  const handleRemoveImage = useCallback(() => {
    setValue('image', null, { shouldValidate: true });
  }, [setValue]);

  const onSubmit = handleSubmit(async (formValues) => {
    setLoading(true);
    setErrorMsg('');

    const brandId = data?._id || data?.id;

    try {
      if (brandId) {
        await BrandApiEndpoints.updateBrand(brandId, {
          name: formValues.name,
          image: formValues.image,
        });
        enqueueSnackbar(
          t('brands.toasts.updated_success') || 'Brand updated successfully',
          { variant: 'success' }
        );
        queryClient.invalidateQueries({ queryKey: ['brand-details', brandId] });
      } else {
        await BrandApiEndpoints.createBrand({
          name: formValues.name,
          image: formValues.image,
        });
        enqueueSnackbar(
          t('brands.toasts.created_success') || 'Brand created successfully',
          { variant: 'success' }
        );
      }

      queryClient.invalidateQueries({ queryKey: ['all-brands'] });
      handleClose();
    } catch (error) {
      const msg = handleApiError(error, setError);
      setErrorMsg(msg);
      enqueueSnackbar(msg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  });

  return {
    t,
    isEdit,
    loading,
    errorMsg,
    methods,
    errors,
    currentImage,
    handleDrop,
    handleRemoveImage,
    onSubmit,
  };
}
