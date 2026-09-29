import HttpHelpers from '../helpers';

const UserApiEndpoints = {
  // 10. List all users
  getAllUsers: (params) => {
    const cleanParams = {};
    if (params?.page) cleanParams.page = params.page;
    if (params?.limit) cleanParams.limit = params.limit;
    if (params?.search) cleanParams.search = params.search;

    return HttpHelpers.authenticatedAxios
      .get('/admin/users', { params: cleanParams })
      .then((response) => response.data);
  },

  // 11. View one user
  getUserById: (userId) =>
    HttpHelpers.authenticatedAxios
      .get(`/admin/users/${userId}`)
      .then((response) => response.data),

  // 12. Update a user's basic info
  updateUser: (userId, data) => {
    const payload = {};
    if (data.name !== undefined) payload.name = data.name;
    if (data.email !== undefined) payload.email = data.email;
    if (data.phone !== undefined) payload.phone = data.phone;

    return HttpHelpers.authenticatedAxios
      .patch(`/admin/users/${userId}`, payload)
      .then((response) => response.data);
  },

  // 13. Change a user's role
  changeUserRole: (userId, role) =>
    HttpHelpers.authenticatedAxios
      .patch(`/admin/users/${userId}/role`, { role })
      .then((response) => response.data),

  // 14. Delete a user (hard delete)
  deleteUser: (userId) =>
    HttpHelpers.authenticatedAxios
      .delete(`/admin/users/${userId}`)
      .then((response) => response.data),

  // Optional: Update active status if supported
  updateUserStatus: (userId, active) =>
    HttpHelpers.authenticatedAxios
      .patch(`/admin/users/${userId}`, { active })
      .then((response) => response.data),
};

export default UserApiEndpoints;
