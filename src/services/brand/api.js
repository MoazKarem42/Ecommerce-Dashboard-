import HttpHelpers from '../helpers';

const BrandApiEndpoints = {
  // 1. List all brands
  getAllBrands: (params) => {
    const cleanParams = {};
    if (params?.page) cleanParams.page = params.page;
    if (params?.limit) cleanParams.limit = params.limit;
    if (params?.search) cleanParams.search = params.search;

    return HttpHelpers.authenticatedAxios
      .get('/brands', { params: cleanParams })
      .then((response) => response.data);
  },

  // 2. View one brand
  getBrandById: (brandId) =>
    HttpHelpers.authenticatedAxios
      .get(`/brands/${brandId}`)
      .then((response) => response.data),

  // 3. Create a brand
  createBrand: (data) => {
    const formData = new FormData();
    if (data.name) formData.append('name', data.name);
    if (data.image && data.image instanceof File) {
      formData.append('image', data.image);
    }

    return HttpHelpers.authenticatedAxios
      .post('/brands', formData)
      .then((response) => response.data);
  },

  // 4. Update a brand
  updateBrand: (brandId, data) => {
    const formData = new FormData();
    if (data.name !== undefined && data.name !== null) formData.append('name', data.name);
    if (data.image && data.image instanceof File) {
      formData.append('image', data.image);
    }

    return HttpHelpers.authenticatedAxios
      .patch(`/brands/${brandId}`, formData)
      .then((response) => response.data);
  },

  // 5. Delete a brand
  deleteBrand: (brandId) =>
    HttpHelpers.authenticatedAxios
      .delete(`/brands/${brandId}`)
      .then((response) => response.data),
};

export default BrandApiEndpoints;
