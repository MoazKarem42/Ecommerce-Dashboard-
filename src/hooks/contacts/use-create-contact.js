import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useSnackbar } from 'notistack';
import { useEffect, useMemo, useState } from 'react';

import ContactApiEndpoints from 'src/services/contact/api';
import { queryClient } from 'src/utils/react-query';
import { handleApiError } from 'src/utils/api-error';
import { useTranslate } from 'src/locales';

export default function useCreateContact({ handleClose, open }) {
  const { t } = useTranslate();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const { enqueueSnackbar } = useSnackbar();

  const ContactSchema = useMemo(
    () =>
      Yup.object().shape({
        name: Yup.string()
          .trim()
          .required(t('contacts.validation.name_required') || 'Sender name is required')
          .min(2, t('contacts.validation.name_min') || 'Name must be at least 2 characters'),
        email: Yup.string()
          .trim()
          .required(t('contacts.validation.email_required') || 'Email is required')
          .email(t('contacts.validation.email_invalid') || 'Invalid email address'),
        phone: Yup.string()
          .trim()
          .required(t('contacts.validation.phone_required') || 'Phone number is required'),
        subject: Yup.string()
          .trim()
          .required(t('contacts.validation.subject_required') || 'Subject is required')
          .min(3, t('contacts.validation.subject_min') || 'Subject must be at least 3 characters'),
        message: Yup.string()
          .trim()
          .required(t('contacts.validation.message_required') || 'Message is required')
          .min(5, t('contacts.validation.message_min') || 'Message must be at least 5 characters'),
      }),
    [t]
  );

  const methods = useForm({
    resolver: yupResolver(ContactSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    },
  });

  const { handleSubmit, reset, setError } = methods;

  useEffect(() => {
    if (open) {
      setErrorMsg('');
      reset({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    }
  }, [open, reset]);

  const onSubmit = handleSubmit(async (formValues) => {
    setLoading(true);
    setErrorMsg('');

    try {
      await ContactApiEndpoints.createContact(formValues);
      enqueueSnackbar(
        t('contacts.toasts.created_success') || 'Message submitted successfully',
        { variant: 'success' }
      );
      queryClient.invalidateQueries({ queryKey: ['all-contacts'] });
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
