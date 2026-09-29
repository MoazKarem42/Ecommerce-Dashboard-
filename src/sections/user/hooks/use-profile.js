import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useSnackbar } from 'notistack';
import { useRouter } from 'src/routes/hooks';
import { useAuthContext } from 'src/auth/hooks';
import AuthApiEndpoints from 'src/services/auth/api';
import { handleApiError } from 'src/utils/api-error';
import { paths } from 'src/routes/paths';

export function useProfile() {
  const { user, updateUserData, logout } = useAuthContext();
  const { enqueueSnackbar } = useSnackbar();
  const router = useRouter();

  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(user?.profileImg || user?.avatar || '');
  const [profileLoading, setProfileLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [deactivateLoading, setDeactivateLoading] = useState(false);
  const [openDeactivateConfirm, setOpenDeactivateConfirm] = useState(false);

  // Profile Form
  const ProfileSchema = Yup.object().shape({
    name: Yup.string().required('Name is required').min(2, 'Name must be at least 2 characters'),
    email: Yup.string().required('Email is required').email('Must be a valid email'),
    phone: Yup.string().required('Phone is required'),
  });

  const profileMethods = useForm({
    resolver: yupResolver(ProfileSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
    },
  });

  useEffect(() => {
    if (user) {
      profileMethods.reset({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
      });
      setAvatarPreview(user.profileImg || user.avatar || '');
    }
  }, [user, profileMethods]);

  const handleAvatarChange = (file) => {
    if (file) {
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const onUpdateProfile = profileMethods.handleSubmit(async (data) => {
    setProfileLoading(true);
    try {
      const formData = new FormData();
      if (data.name !== user?.name) formData.append('name', data.name);
      if (data.email !== user?.email) formData.append('email', data.email);
      if (data.phone !== user?.phone) formData.append('phone', data.phone);
      if (avatarFile) formData.append('profileImg', avatarFile);

      const response = await AuthApiEndpoints.updateProfile(formData);
      const updatedUser = response?.data || response;
      updateUserData(updatedUser);
      enqueueSnackbar('Profile updated successfully', { variant: 'success' });
      setAvatarFile(null);
    } catch (error) {
      const msg = handleApiError(error, profileMethods.setError);
      enqueueSnackbar(msg, { variant: 'error' });
    } finally {
      setProfileLoading(false);
    }
  });

  // Password Form
  const PasswordSchema = Yup.object().shape({
    password: Yup.string().required('Current password is required'),
    newPassword: Yup.string()
      .required('New password is required')
      .min(8, 'New password must be at least 8 characters')
      .max(20, 'New password cannot exceed 20 characters')
      .notOneOf([Yup.ref('password')], 'New password must be different from current password'),
  });

  const passwordMethods = useForm({
    resolver: yupResolver(PasswordSchema),
    defaultValues: {
      password: '',
      newPassword: '',
    },
  });

  const onChangePassword = passwordMethods.handleSubmit(async (data) => {
    setPasswordLoading(true);
    try {
      await AuthApiEndpoints.changePassword({
        password: data.password,
        newPassword: data.newPassword,
      });
      enqueueSnackbar('Your password changed successfully', { variant: 'success' });
      passwordMethods.reset();
    } catch (error) {
      const msg = handleApiError(error, passwordMethods.setError);
      enqueueSnackbar(msg, { variant: 'error' });
    } finally {
      setPasswordLoading(false);
    }
  });

  // Deactivate Account
  const onDeactivateAccount = async () => {
    setDeactivateLoading(true);
    try {
      await AuthApiEndpoints.deleteAccount();
      enqueueSnackbar('Account deactivated successfully', { variant: 'info' });
      await logout();
      router.push(paths.auth.jwt.login);
    } catch (error) {
      const msg = handleApiError(error);
      enqueueSnackbar(msg, { variant: 'error' });
    } finally {
      setDeactivateLoading(false);
      setOpenDeactivateConfirm(false);
    }
  };

  return {
    user,
    avatarPreview,
    handleAvatarChange,
    profileMethods,
    profileLoading,
    onUpdateProfile,
    passwordMethods,
    passwordLoading,
    onChangePassword,
    openDeactivateConfirm,
    setOpenDeactivateConfirm,
    deactivateLoading,
    onDeactivateAccount,
  };
}
