import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useSnackbar } from 'notistack';
import { useEffect, useMemo, useState } from 'react';

import ContactApiEndpoints from 'src/services/contact/api';
import { queryClient } from 'src/utils/react-query';
import { handleApiError } from 'src/utils/api-error';
import { useTranslate } from 'src/locales';

export default function useReplyContact({ handleClose, open, data }) {
  const { t } = useTranslate();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const { enqueueSnackbar } = useSnackbar();

  const contactId = data?._id || data?.id;

  const ReplySchema = useMemo(
    () =>
      Yup.object().shape({
        status: Yup.string()
          .required(t('contacts.validation.status_required') || 'Status is required'),
        reply: Yup.string()
          .trim()
          .required(t('contacts.validation.reply_required') || 'Reply message is required')
          .min(2, t('contacts.validation.reply_min') || 'Reply must be at least 2 characters'),
      }),
    [t]
  );

  const methods = useForm({
    resolver: yupResolver(ReplySchema),
    defaultValues: {
      status: 'resolved',
      reply: '',
    },
  });

  const { handleSubmit, reset, setError } = methods;

  useEffect(() => {
    if (open) {
      setErrorMsg('');
      reset({
        status: data?.status || 'resolved',
        reply: data?.reply || '',
      });
    }
  }, [open, data, reset]);

  const onSubmit = handleSubmit(async (formValues) => {
    if (!contactId) return;

    setLoading(true);
    setErrorMsg('');

    try {
      await ContactApiEndpoints.updateContact(contactId, {
        status: formValues.status,
        reply: formValues.reply,
        isRead: true,
      });

      enqueueSnackbar(
        t('contacts.toasts.reply_sent') || 'Reply saved and sent successfully',
        { variant: 'success' }
      );

      queryClient.invalidateQueries({ queryKey: ['all-contacts'] });
      queryClient.invalidateQueries({ queryKey: ['contact-details', contactId] });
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
