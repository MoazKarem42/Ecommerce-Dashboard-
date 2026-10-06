import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useSnackbar } from 'notistack';
import { useEffect, useMemo, useState } from 'react';

import AboutApiEndpoints from 'src/services/about/api';
import { queryClient } from 'src/utils/react-query';
import { handleApiError } from 'src/utils/api-error';
import { useTranslate } from 'src/locales';

export default function useBatchAbout({ handleClose, open, currentItems = [] }) {
  const { t } = useTranslate();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const { enqueueSnackbar } = useSnackbar();

  const BatchSchema = useMemo(
    () =>
      Yup.object().shape({
        item1_title: Yup.string().trim().required(t('about.validation.title_required') || 'Section 1 Title is required'),
        item1_description: Yup.string().trim().required(t('about.validation.description_required') || 'Section 1 Description is required'),
        item2_title: Yup.string().trim().required(t('about.validation.title_required') || 'Section 2 Title is required'),
        item2_description: Yup.string().trim().required(t('about.validation.description_required') || 'Section 2 Description is required'),
        item3_title: Yup.string().trim().required(t('about.validation.title_required') || 'Section 3 Title is required'),
        item3_description: Yup.string().trim().required(t('about.validation.description_required') || 'Section 3 Description is required'),
      }),
    [t]
  );

  const methods = useForm({
    resolver: yupResolver(BatchSchema),
    defaultValues: {
      item1_title: '',
      item1_description: '',
      item2_title: '',
      item2_description: '',
      item3_title: '',
      item3_description: '',
    },
  });

  const { handleSubmit, reset, setError } = methods;

  useEffect(() => {
    if (open) {
      setErrorMsg('');
      const item1 = currentItems[0] || {};
      const item2 = currentItems[1] || {};
      const item3 = currentItems[2] || {};

      reset({
        item1_title: item1.title || 'About Our Store',
        item1_description: item1.description || '',
        item2_title: item2.title || 'Our Mission',
        item2_description: item2.description || '',
        item3_title: item3.title || 'Our Vision',
        item3_description: item3.description || '',
      });
    }
  }, [open, currentItems, reset]);

  const onSubmit = handleSubmit(async (formValues) => {
    setLoading(true);
    setErrorMsg('');

    const payload = [
      { title: formValues.item1_title, description: formValues.item1_description },
      { title: formValues.item2_title, description: formValues.item2_description },
      { title: formValues.item3_title, description: formValues.item3_description },
    ];

    try {
      await AboutApiEndpoints.batchReplaceAbout(payload);
      enqueueSnackbar(
        t('about.toasts.batch_success') || 'All 3 About sections updated successfully',
        { variant: 'success' }
      );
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
    loading,
    errorMsg,
    methods,
    onSubmit,
  };
}
