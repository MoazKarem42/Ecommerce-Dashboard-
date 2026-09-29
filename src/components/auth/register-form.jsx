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

import { useRouter } from 'src/routes/hooks';
import { useBoolean } from 'src/hooks/use-boolean';
import { useAuthContext } from 'src/auth/hooks';
import { PATH_AFTER_LOGIN } from 'src/config-global';
import FormProvider, { RHFTextField } from 'src/components/hook-form';
import Iconify from 'src/components/iconify';
import { paths } from '@/routes/paths';
import { handleApiError } from '@/utils/api-error';

// ----------------------------------------------------------------------

export default function RegisterForm({ sx = {}, ...other }) {
  const { register: registerUser } = useAuthContext();
  const router = useRouter();
  const [errorMsg, setErrorMsg] = useState('');
  const password = useBoolean();

  const RegisterSchema = Yup.object().shape({
    name: Yup.string()
      .required('Name is required')
      .min(2, 'Name must be at least 2 characters')
      .max(20, 'Name cannot exceed 20 characters'),
    email: Yup.string()
      .required('Email is required')
      .email('Must be a valid email address'),
    phone: Yup.string()
      .required('Phone number is required')
      .matches(/^01[0125][0-9]{8}$/, 'Must be a valid Egyptian phone number (e.g. 01012345678)'),
    password: Yup.string()
      .required('Password is required')
      .min(8, 'Password must be at least 8 characters')
      .max(20, 'Password cannot exceed 20 characters'),
  });

  const methods = useForm({
    resolver: yupResolver(RegisterSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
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
      await registerUser?.(data.name, data.email, data.phone, data.password);
      reset();
      router.push(PATH_AFTER_LOGIN);
    } catch (error) {
      const msg = handleApiError(error, setError);
      setErrorMsg(msg);
    }
  });

  return (
    <Box sx={sx} {...other}>
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2.5}>
          <Box sx={{ mb: 1 }}>
            <Typography variant="h4">Get started</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
              Already have an account?{' '}
              <Typography
                component={RouterLink}
                href={paths.auth.jwt.login}
                variant="subtitle2"
                sx={{ color: 'primary.main', textDecoration: 'none' }}
              >
                Sign in
              </Typography>
            </Typography>
          </Box>

          {!!errorMsg && (
            <Alert severity="error" sx={{ whiteSpace: 'pre-line' }}>
              {errorMsg}
            </Alert>
          )}

          <RHFTextField
            name="name"
            label="Full Name"
            placeholder="John Doe"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Iconify icon="eva:person-outline" />
                </InputAdornment>
              ),
            }}
          />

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
            name="phone"
            label="Egyptian Phone Number"
            placeholder="01012345678"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Iconify icon="eva:phone-outline" />
                </InputAdornment>
              ),
            }}
          />

          <RHFTextField
            name="password"
            label="Password"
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
            color="primary"
            type="submit"
            variant="contained"
            size="large"
            loading={isSubmitting}
            sx={{ mt: 1 }}
          >
            Create Account
          </LoadingButton>
        </Stack>
      </FormProvider>
    </Box>
  );
}

RegisterForm.propTypes = {
  sx: PropTypes.object,
};
