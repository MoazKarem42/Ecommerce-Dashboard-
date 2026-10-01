import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';
import { useSnackbar } from 'notistack';
import { useEffect, useMemo, useState } from 'react';

import SubCategoryApiEndpoints from 'src/services/sub-category/api';
import { useGetAllCategories } from 'src/services/category/queries';
import { queryClient } from 'src/utils/react-query';
import { handleApiError } from 'src/utils/api-error';
import { useTranslate } from 'src/locales';

export default function useCreateEditSubCategory({ handleClose, open, data, defaultCategoryId }) {
  const { t } = useTranslate();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const { enqueueSnackbar } = useSnackbar();

  const isEdit = Boolean(data && (data._id || data.id));

  // Load parent categories for selection
  const categoriesQuery = useGetAllCategories({ limit: 100 });
  const categoryOptions = useMemo(() => {
    const raw = categoriesQuery?.data;
    const items = Array.isArray(raw?.data) ? raw.data : Array.isArray(raw) ? raw : [];
    return items.map((cat) => ({
      value: cat._id || cat.id,
      label: cat.name,
    }));
  }, [categoriesQuery?.data]);

  const SubCategorySchema = useMemo(
    () =>
      Yup.object().shape({
        name: Yup.string()
          .trim()
          .required(t('sub_categories.validation.name_required') || 'Sub-category name is required')
          .min(2, t('sub_categories.validation.name_min') || 'Sub-category name must be at least 2 characters'),
        category: Yup.string().required(
          t('sub_categories.validation.category_required') || 'Parent category is required'
        ),
      }),
    [t]
  );

  const methods = useForm({
    resolver: yupResolver(SubCategorySchema),
    defaultValues: {
      name: '',
      category: defaultCategoryId || '',
    },
  });

  const {
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = methods;

  useEffect(() => {
    if (open) {
      setErrorMsg('');
      if (data && (data._id || data.id)) {
        const catId = typeof data.category === 'object' ? data.category?._id : data.category;
        reset({
          name: data.name || '',
          category: catId || defaultCategoryId || '',
        });
      } else {
        reset({
          name: '',
          category: defaultCategoryId || '',
        });
      }
    }
  }, [open, data, defaultCategoryId, reset]);

  const onSubmit = handleSubmit(async (formValues) => {
    setLoading(true);
    setErrorMsg('');

    const subCategoryId = data?._id || data?.id;

    try {
      if (subCategoryId) {
        await SubCategoryApiEndpoints.updateSubCategory(subCategoryId, {
          name: formValues.name,
          category: formValues.category,
        });
        enqueueSnackbar(
          t('sub_categories.toasts.updated_success') || 'Sub-category updated successfully',
          { variant: 'success' }
        );
      } else {
        await SubCategoryApiEndpoints.createSubCategory({
          name: formValues.name,
          category: formValues.category,
        });
        enqueueSnackbar(
          t('sub_categories.toasts.created_success') || 'Sub-category created successfully',
          { variant: 'success' }
        );
      }

      queryClient.invalidateQueries({ queryKey: ['all-sub-categories'] });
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
    categoryOptions,
    onSubmit,
  };
}
