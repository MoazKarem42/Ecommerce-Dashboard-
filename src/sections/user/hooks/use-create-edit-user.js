import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';
import { useSnackbar } from 'notistack';
import { useEffect, useMemo, useState } from 'react';

import UserApiEndpoints from 'src/services/user/api';
import { queryClient } from 'src/utils/react-query';
import { useAuthContext } from 'src/auth/hooks';
import { handleApiError } from 'src/utils/api-error';

export default function useUserCreateEditPopup({ handleClose, open, data }) {
  const { user: currentUser } = useAuthContext();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const { enqueueSnackbar } = useSnackbar();

  const isCurrentUser = Boolean(
    currentUser && data && (currentUser._id === data._id || currentUser.id === data._id || currentUser.email === data.email)
  );

  const roleOptions = [
    { label: 'User', value: 'user' },
    { label: 'Admin', value: 'admin' },
    { label: 'Manager', value: 'manager' },
  ];

  const UserSchema = useMemo(
    () =>
      Yup.object().shape({
        name: Yup.string().required('Name is required').min(2, 'Name must be at least 2 characters'),
        email: Yup.string().required('Email is required').email('Must be a valid email'),
        phone: Yup.string().required('Phone number is required'),
        role: Yup.string(),
      }),
    []
  );

  const methods = useForm({
    resolver: yupResolver(UserSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      role: 'user',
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
          name: data.name || '',
          email: data.email || '',
          phone: data.phone || '',
          role: data.role || 'user',
        });
      } else {
        reset({
          name: '',
          email: '',
          phone: '',
          role: 'user',
        });
      }
    }
  }, [open, data, reset]);

  const onSubmit = handleSubmit(async (formValues) => {
    setLoading(true);
    setErrorMsg('');

    const userId = data?._id || data?.id;

    try {
      // 1. Update basic info (name, email, phone)
      await UserApiEndpoints.updateUser(userId, {
        name: formValues.name,
        email: formValues.email,
        phone: formValues.phone,
      });

      // 2. If role changed and not current user, call role endpoint
      if (formValues.role && formValues.role !== data?.role) {
        if (!isCurrentUser) {
          await UserApiEndpoints.changeUserRole(userId, formValues.role);
        }
      }

      enqueueSnackbar('User updated successfully', { variant: 'success' });
      queryClient.invalidateQueries({ queryKey: ['all-users'] });
      queryClient.invalidateQueries({ queryKey: ['user-details', userId] });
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
    loading,
    errorMsg,
    methods,
    roleOptions,
    isCurrentUser,
    errors,
    onSubmit,
  };
}