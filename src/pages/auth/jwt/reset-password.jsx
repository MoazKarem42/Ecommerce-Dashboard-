import { Helmet } from 'react-helmet-async';
import JwtResetPasswordView from 'src/sections/auth/jwt/jwt-reset-password-view';

// ----------------------------------------------------------------------

export default function ResetPasswordPage() {
  return (
    <>
      <Helmet>
        <title> Reset Password </title>
      </Helmet>

      <JwtResetPasswordView />
    </>
  );
}
