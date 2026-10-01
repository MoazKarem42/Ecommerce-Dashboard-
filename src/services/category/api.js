import HttpHelpers from '../helpers';

const CategoryApiEndpoints = {
  // 1. List all categories
  getAllCategories: (params) => {
    const cleanParams = {};
    if (params?.page) cleanParams.page = params.page;
    if (params?.limit) cleanParams.limit = params.limit;
    if (params?.search) cleanParams.search = params.search;

    return HttpHelpers.authenticatedAxios
      .get('/categories', { params: cleanParams })
      .then((response) => response.data);
  },

  // 2. View one category
  getCategoryById: (categoryId) =>
    HttpHelpers.authenticatedAxios
      .get(`/categories/${categoryId}`)
      .then((response) => response.data),

  // 3. Create a category
  createCategory: (data) => {
    const formData = new FormData();
    if (data.name) formData.append('name', data.name);
    if (data.image && data.image instanceof File) {
      formData.append('image', data.image);
    }

    return HttpHelpers.authenticatedAxios
      .post('/categories', formData)
      .then((response) => response.data);
  },

  // 4. Update a category
  updateCategory: (categoryId, data) => {
    const formData = new FormData();
    if (data.name !== undefined && data.name !== null) formData.append('name', data.name);
    if (data.image && data.image instanceof File) {
      formData.append('image', data.image);
    }

    return HttpHelpers.authenticatedAxios
      .patch(`/categories/${categoryId}`, formData)
      .then((response) => response.data);
  },

  // 5. Delete a category
  deleteCategory: (categoryId) =>
    HttpHelpers.authenticatedAxios
      .delete(`/categories/${categoryId}`)
      .then((response) => response.data),
};

export default CategoryApiEndpoints;
