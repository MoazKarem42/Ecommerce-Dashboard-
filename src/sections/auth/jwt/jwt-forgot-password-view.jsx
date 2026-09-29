import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';

import LoadingButton from '@mui/lab/LoadingButton';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import InputAdornment from '@mui/material/InputAdornment';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { RouterLink } from 'src/routes/components';
import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import { useSnackbar } from 'notistack';

import FormProvider, { RHFTextField } from 'src/components/hook-form';
import Iconify from 'src/components/iconify';
import AuthApiEndpoints from '@/services/auth/api';
import { handleApiError } from '@/utils/api-error';

// ----------------------------------------------------------------------

export default function JwtForgotPasswordView() {
  const router = useRouter();
  const { enqueueSnackbar } = useSnackbar();
  const [errorMsg, setErrorMsg] = useState('');

  const Schema = Yup.object().shape({
    email: Yup.string()
      .required('Email is required')
      .email('Must be a valid email address'),
  });

  const methods = useForm({
    resolver: yupResolver(Schema),
    defaultValues: {
      email: '',
    },
  });

  const {
    handleSubmit,
    setError,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (formValues) => {
    setErrorMsg('');
    try {
      await AuthApiEndpoints.forgetPassword({ email: formValues.email });
      enqueueSnackbar('OTP sent successfully to your email', { variant: 'success' });
      router.push(`${paths.auth.jwt.otp}?email=${encodeURIComponent(formValues.email)}`);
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
    <Box>
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2.5}>
          <Box sx={{ mb: 1 }}>
            <Typography variant="h4">Forgot Password</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
              Please enter the email address associated with your account and we will send you an OTP to reset your password.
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

          <LoadingButton
            fullWidth
            size="large"
            type="submit"
            variant="contained"
            loading={isSubmitting}
          >
            Send OTP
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
