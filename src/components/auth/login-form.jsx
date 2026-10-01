import { yupResolver } from '@hookform/resolvers/yup';
import PropTypes from 'prop-types';
import { useState } from 'react';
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

import { useRouter, useSearchParams } from 'src/routes/hooks';
import { useBoolean } from 'src/hooks/use-boolean';
import { useAuthContext } from 'src/auth/hooks';
import { PATH_AFTER_LOGIN } from 'src/config-global';
import FormProvider, { RHFTextField } from 'src/components/hook-form';
import Iconify from 'src/components/iconify';
import { paths } from '@/routes/paths';
import { handleApiError } from '@/utils/api-error';

// ----------------------------------------------------------------------

export default function LoginForm({ sx = {}, ...other }) {
  const { login } = useAuthContext();
  const router = useRouter();
  const [errorMsg, setErrorMsg] = useState('');
  const searchParams = useSearchParams();
  const returnTo = searchParams.get('returnTo');

  const password = useBoolean();

  const LoginSchema = Yup.object().shape({
    email: Yup.string().required('Email is required').email('Invalid email address'),
    password: Yup.string().required('Password is required'),
  });

  const methods = useForm({
    resolver: yupResolver(LoginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const {
    reset,
    handleSubmit,
    setError,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    setErrorMsg('');
    try {
      await login?.(data.email, data.password);
      reset();
      router.push(returnTo || PATH_AFTER_LOGIN);
    } catch (error) {
      if (error?.response?.status === 403) {
        setErrorMsg('This account is deactivated. Please contact support.');
      } else {
        const msg = handleApiError(error, setError);
        setErrorMsg(msg);
      }
    }
  });

  return (
    <Box sx={sx} {...other}>
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2.5}>
          <Box sx={{ mb: 1 }}>
            <Typography variant="h4">Sign In</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
              Don&apos;t have an account?{' '}
              <Typography
                component={RouterLink}
                href={paths.auth.jwt.register}
                variant="subtitle2"
                sx={{ color: 'primary.main', textDecoration: 'none' }}
              >
                Register
              </Typography>
            </Typography>
          </Box>

          {!!errorMsg && (
            <Alert severity="error" sx={{ whiteSpace: 'pre-line' }}>
              {errorMsg}
            </Alert>
          )}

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
            label="Password"
            type={password.value ? 'text' : 'password'}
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

          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Typography
              component={RouterLink}
              href={paths.auth.jwt.forgotPassword}
              variant="body2"
              sx={{
                color: 'primary.main',
                textDecoration: 'none',
                fontWeight: 600,
              }}
            >
              Forgot password?
            </Typography>
          </Box>

          <LoadingButton
            fullWidth
            color="primary"
            type="submit"
            variant="contained"
            size="small"
            loading={isSubmitting}
          >
            Sign In
          </LoadingButton>
        </Stack>
      </FormProvider>
    </Box>
  );
}

LoginForm.propTypes = {
  sx: PropTypes.object,
};
