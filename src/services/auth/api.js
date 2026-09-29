import HttpHelpers from '../helpers';

const AuthApiEndpoints = {
  // 1. Register
  register: (data) =>
    HttpHelpers.unAuthenticatedAxios.post('/auth/register', data).then((res) => res.data),

  // 2. Login
  login: (data) =>
    HttpHelpers.unAuthenticatedAxios.post('/auth/login', data).then((res) => res.data),

  // 3. Forget password (request OTP)
  forgetPassword: (data) =>
    HttpHelpers.unAuthenticatedAxios.post('/auth/forget-password', data).then((res) => res.data),

  // 4. Verify OTP
  verifyOtp: (data) =>
    HttpHelpers.unAuthenticatedAxios.post('/auth/verify-otp', data).then((res) => res.data),

  // 5. Reset password
  resetPassword: (data) =>
    HttpHelpers.unAuthenticatedAxios.post('/auth/reset-password', data).then((res) => res.data),

  // 6. Get my profile
  getProfileData: () =>
    HttpHelpers.authenticatedAxios.get('/users/me').then((res) => res.data),

  // 7. Update my profile (multipart/form-data)
  updateProfile: (formData) =>
    HttpHelpers.authenticatedAxios
      .patch('/users/me', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      .then((res) => res.data),

  // 8. Change password (logged-in user)
  changePassword: async (data) => {
    try {
      const res = await HttpHelpers.authenticatedAxios.patch('/users/change_password', data);
      return res.data;
    } catch (err) {
      if (err.response?.status === 404) {
        // Fallback in case endpoint uses hyphen
        const res = await HttpHelpers.authenticatedAxios.patch('/users/change-password', data);
        return res.data;
      }
      throw err;
    }
  },

  // 9. Delete my account (soft delete)
  deleteAccount: () =>
    HttpHelpers.authenticatedAxios.delete('/users/me').then((res) => res.data),
};

export default AuthApiEndpoints;
