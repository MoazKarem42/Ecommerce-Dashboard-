import HttpHelpers from '../helpers';

const SettingsApiEndpoints = {
  // 1. Get store settings (auto-creates default store information if empty)
  getSettings: () =>
    HttpHelpers.authenticatedAxios
      .get('/settings')
      .then((response) => response.data),

  // 2. Create / Upsert store settings (Admin)
  createSettings: (data) =>
    HttpHelpers.authenticatedAxios
      .post('/settings', {
        email: data.email,
        phone: data.phone,
        address: data.address,
        storeDays: data.storeDays,
        workingHours: data.workingHours,
      })
      .then((response) => response.data),

  // 3. Partial / Full Update store settings (Admin: PUT or PATCH)
  updateSettings: (data) =>
    HttpHelpers.authenticatedAxios
      .put('/settings', {
        email: data.email,
        phone: data.phone,
        address: data.address,
        storeDays: data.storeDays,
        workingHours: data.workingHours,
      })
      .then((response) => response.data),

  // 4. Reset to defaults (Admin: DELETE /api/settings)
  resetSettings: () =>
    HttpHelpers.authenticatedAxios
      .delete('/settings')
      .then((response) => response.data),
};

export default SettingsApiEndpoints;
