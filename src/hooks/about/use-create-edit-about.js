import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';
import { useSnackbar } from 'notistack';
import { useEffect, useMemo, useState } from 'react';

import AboutApiEndpoints from 'src/services/about/api';
import { queryClient } from 'src/utils/react-query';
import { handleApiError } from 'src/utils/api-error';
import { useTranslate } from 'src/locales';

export default function useCreateEditAbout({ handleClose, open, data }) {
  const { t } = useTranslate();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const { enqueueSnackbar } = useSnackbar();

  const isEdit = Boolean(data && (data._id || data.id));

  const AboutSchema = useMemo(
    () =>
      Yup.object().shape({
        title: Yup.string()
          .trim()
          .required(t('about.validation.title_required') || 'Title is required')
          .min(2, t('about.validation.title_min') || 'Title must be at least 2 characters')
          .max(120, t('about.validation.title_max') || 'Title cannot exceed 120 characters'),
        description: Yup.string()
          .trim()
          .required(t('about.validation.description_required') || 'Description is required')
          .min(5, t('about.validation.description_min') || 'Description must be at least 5 characters')
          .max(2000, t('about.validation.description_max') || 'Description cannot exceed 2000 characters'),
      }),
    [t]
  );

  const methods = useForm({
    resolver: yupResolver(AboutSchema),
    defaultValues: {
      title: '',
      description: '',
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
        reset({
          title: data.title || '',
          description: data.description || '',
        });
      } else {
        reset({
          title: '',
          description: '',
        });
      }
    }
  }, [open, data, reset]);

  const onSubmit = handleSubmit(async (formValues) => {
    setLoading(true);
    setErrorMsg('');

    const aboutId = data?._id || data?.id;

    try {
      if (aboutId) {
        await AboutApiEndpoints.updateAbout(aboutId, {
          title: formValues.title,
          description: formValues.description,
        });
        enqueueSnackbar(
          t('about.toasts.updated_success') || 'About document updated successfully',
          { variant: 'success' }
        );
        queryClient.invalidateQueries({ queryKey: ['about-details', aboutId] });
      } else {
        await AboutApiEndpoints.createAbout({
          title: formValues.title,
          description: formValues.description,
        });
        enqueueSnackbar(
          t('about.toasts.created_success') || 'About document created successfully',
          { variant: 'success' }
        );
      }

      queryClient.invalidateQueries({ queryKey: ['all-about'] });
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
    onSubmit,
  };
}
