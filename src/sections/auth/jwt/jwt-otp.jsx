import { yupResolver } from '@hookform/resolvers/yup';
import { useEffect, useState } from 'react';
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
import { useRouter, useSearchParams } from 'src/routes/hooks';
import { useSnackbar } from 'notistack';

import FormProvider, { RHFTextField } from 'src/components/hook-form';
import Iconify from 'src/components/iconify';
import AuthApiEndpoints from '@/services/auth/api';
import { handleApiError } from '@/utils/api-error';

// ----------------------------------------------------------------------

export default function JwtOtpView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailParam = searchParams.get('email') || '';
  const { enqueueSnackbar } = useSnackbar();
  const [errorMsg, setErrorMsg] = useState('');

  const Schema = Yup.object().shape({
    email: Yup.string()
      .required('Email is required')
      .email('Must be a valid email address'),
    otp: Yup.string().required('OTP code is required'),
  });

  const methods = useForm({
    resolver: yupResolver(Schema),
    defaultValues: {
      email: emailParam,
      otp: '',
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
      reset({ email: emailParam, otp: '' });
    }
  }, [emailParam, reset]);

  const onSubmit = handleSubmit(async (formValues) => {
    setErrorMsg('');
    try {
      await AuthApiEndpoints.verifyOtp({
        email: formValues.email,
        otp: formValues.otp,
      });

      enqueueSnackbar('OTP verified successfully', { variant: 'success' });
      router.push(`${paths.auth.jwt.resetPassword}?email=${encodeURIComponent(formValues.email)}`);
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
            <Typography variant="h4">Verify OTP</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
              Enter the OTP sent to your email to verify your request.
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
            name="otp"
            label="Verification Code (OTP)"
            placeholder="Enter OTP code"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Iconify icon="eva:shield-outline" />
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
            Verify OTP
          </LoadingButton>

          <Box sx={{ textAlign: 'center', mt: 1 }}>
            <Typography
              component={RouterLink}
              href={paths.auth.jwt.forgotPassword}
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
              Resend or change email
            </Typography>
          </Box>
        </Stack>
      </FormProvider>
    </Box>
  );
}
