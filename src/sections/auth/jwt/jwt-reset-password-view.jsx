import { yupResolver } from '@hookform/resolvers/yup';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';

import LoadingButton from '@mui/lab/LoadingButton';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { RouterLink } from 'src/routes/components';
import { paths } from 'src/routes/paths';
import { useRouter, useSearchParams } from 'src/routes/hooks';
import { useSnackbar } from 'notistack';
import { useBoolean } from 'src/hooks/use-boolean';

import FormProvider, { RHFTextField } from 'src/components/hook-form';
import Iconify from 'src/components/iconify';
import AuthApiEndpoints from '@/services/auth/api';
import { handleApiError } from '@/utils/api-error';

// ----------------------------------------------------------------------

export default function JwtResetPasswordView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailParam = searchParams.get('email') || '';
  const { enqueueSnackbar } = useSnackbar();
  const [errorMsg, setErrorMsg] = useState('');
  const password = useBoolean();

  const Schema = Yup.object().shape({
    email: Yup.string()
      .required('Email is required')
      .email('Must be a valid email address'),
    password: Yup.string()
      .required('New password is required')
      .min(8, 'Password must be at least 8 characters')
      .max(20, 'Password cannot exceed 20 characters'),
  });

  const methods = useForm({
    resolver: yupResolver(Schema),
    defaultValues: {
      email: emailParam,
      password: '',
    },
  });

  const {
    reset,
    handleSubmit,
    setError,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    if (emailParam) {
      reset({ email: emailParam, password: '' });
    }
  }, [emailParam, reset]);

  const onSubmit = handleSubmit(async (formValues) => {
    setErrorMsg('');
    try {
      await AuthApiEndpoints.resetPassword({
        email: formValues.email,
        password: formValues.password,
      });

      enqueueSnackbar('Password reset successfully. Try logging in now.', { variant: 'success' });
      router.push(paths.auth.jwt.login);
    } catch (error) {
      const msg = handleApiError(error, setError);
      setErrorMsg(msg);
    }
  });

  return (
    <Box>
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2.5}>
          <Box sx={{ mb: 1 }}>
            <Typography variant="h4">Reset Password</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
              Enter your email and create a new password (8-20 characters).
            </Typography>
          </Box>

          {!!errorMsg && <Alert severity="error">{errorMsg}</Alert>}

          <RHFTextField
            name="email"
            label="Email Address"
            placeholder="example@domain.com"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Iconify icon="eva:email-outline" />
                </InputAdornment>
              ),
            }}
          />

          <RHFTextField
            name="password"
            label="New Password"
            type={password.value ? 'text' : 'password'}
            helperText="8-20 characters"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Iconify icon="eva:lock-outline" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={password.onToggle} edge="end">
                    <Iconify icon={password.value ? 'eva:eye-outline' : 'eva:eye-off-outline'} />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <LoadingButton
            fullWidth
            size="large"
            type="submit"
            variant="contained"
            loading={isSubmitting}
          >
            Reset Password
          </LoadingButton>

          <Box sx={{ textAlign: 'center', mt: 1 }}>
            <Typography
              component={RouterLink}
              href={paths.auth.jwt.login}
              variant="subtitle2"
              sx={{
                color: 'primary.main',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.5,
              }}
            >
              <Iconify icon="eva:arrow-back-fill" width={16} />
              Return to sign in
            </Typography>
          </Box>
        </Stack>
      </FormProvider>
    </Box>
  );
}
