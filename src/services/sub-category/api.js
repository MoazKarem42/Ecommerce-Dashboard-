import HttpHelpers from '../helpers';

const SubCategoryApiEndpoints = {
  // 1. List sub-categories (supports category filter, search, pagination)
  getAllSubCategories: (params) => {
    const cleanParams = {};
    if (params?.page) cleanParams.page = params.page;
    if (params?.limit) cleanParams.limit = params.limit;
    if (params?.search) cleanParams.search = params.search;
    if (params?.category) cleanParams.category = params.category;

    return HttpHelpers.authenticatedAxios
      .get('/sub-categories', { params: cleanParams })
      .then((response) => response.data);
  },

  // 2. View one sub-category
  getSubCategoryById: (subCategoryId) =>
    HttpHelpers.authenticatedAxios
      .get(`/sub-categories/${subCategoryId}`)
      .then((response) => response.data),

  // 3. Create a sub-category
  createSubCategory: (data) => {
    const payload = {
      name: data.name,
      category: data.category,
    };

    return HttpHelpers.authenticatedAxios
      .post('/sub-categories', payload)
      .then((response) => response.data);
  },

  // 4. Update a sub-category
  updateSubCategory: (subCategoryId, data) => {
    const payload = {};
    if (data.name !== undefined) payload.name = data.name;
    if (data.category !== undefined) payload.category = data.category;

    return HttpHelpers.authenticatedAxios
      .patch(`/sub-categories/${subCategoryId}`, payload)
      .then((response) => response.data);
  },

  // 5. Delete a sub-category
  deleteSubCategory: (subCategoryId) =>
    HttpHelpers.authenticatedAxios
      .delete(`/sub-categories/${subCategoryId}`)
      .then((response) => response.data),
};

export default SubCategoryApiEndpoints;
