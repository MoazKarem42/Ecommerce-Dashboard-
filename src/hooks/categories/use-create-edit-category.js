import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';
import { useSnackbar } from 'notistack';
import { useEffect, useMemo, useState, useCallback } from 'react';

import CategoryApiEndpoints from 'src/services/category/api';
import { queryClient } from 'src/utils/react-query';
import { handleApiError } from 'src/utils/api-error';
import { useTranslate } from 'src/locales';

export default function useCreateEditCategory({ handleClose, open, data }) {
  const { t } = useTranslate();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const { enqueueSnackbar } = useSnackbar();

  const isEdit = Boolean(data && (data._id || data.id));

  const CategorySchema = useMemo(
    () =>
      Yup.object().shape({
        name: Yup.string()
          .trim()
          .required(t('categories.validation.name_required') || 'Category name is required')
          .min(2, t('categories.validation.name_min') || 'Category name must be at least 2 characters')
          .max(50, t('categories.validation.name_max') || 'Category name cannot exceed 50 characters'),
        image: Yup.mixed().nullable(),
      }),
    [t]
  );

  const methods = useForm({
    resolver: yupResolver(CategorySchema),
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

    const categoryId = data?._id || data?.id;

    try {
      if (categoryId) {
        await CategoryApiEndpoints.updateCategory(categoryId, {
          name: formValues.name,
          image: formValues.image,
        });
        enqueueSnackbar(
          t('categories.toasts.updated_success') || 'Category updated successfully',
          { variant: 'success' }
        );
        queryClient.invalidateQueries({ queryKey: ['category-details', categoryId] });
      } else {
        await CategoryApiEndpoints.createCategory({
          name: formValues.name,
          image: formValues.image,
        });
        enqueueSnackbar(
          t('categories.toasts.created_success') || 'Category created successfully',
          { variant: 'success' }
        );
      }

      queryClient.invalidateQueries({ queryKey: ['all-categories'] });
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
