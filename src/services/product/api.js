import HttpHelpers from '../helpers';

const ProductApiEndpoints = {
  // 1. List products (supports pagination, search, category, brand, minPrice, maxPrice)
  getAllProducts: (params) => {
    const cleanParams = {};
    if (params?.page) cleanParams.page = params.page;
    if (params?.limit) cleanParams.limit = params.limit;
    if (params?.search) cleanParams.search = params.search;
    if (params?.category) cleanParams.category = params.category;
    if (params?.brand) cleanParams.brand = params.brand;
    if (params?.minPrice !== undefined && params?.minPrice !== null && params?.minPrice !== '') {
      cleanParams.minPrice = params.minPrice;
    }
    if (params?.maxPrice !== undefined && params?.maxPrice !== null && params?.maxPrice !== '') {
      cleanParams.maxPrice = params.maxPrice;
    }

    return HttpHelpers.authenticatedAxios
      .get('/products', { params: cleanParams })
      .then((response) => response.data);
  },

  // 2. View one product (with populated category, brand, subCategory)
  getProductById: (productId) =>
    HttpHelpers.authenticatedAxios
      .get(`/products/${productId}`)
      .then((response) => response.data),

  // 3. Create a product (admin only, multipart/form-data)
  createProduct: (data) => {
    const formData = new FormData();

    if (data.title) formData.append('title', data.title);
    if (data.description !== undefined && data.description !== null && data.description !== '') {
      formData.append('description', data.description);
    }
    if (data.quantity !== undefined && data.quantity !== null && data.quantity !== '') {
      formData.append('quantity', data.quantity);
    }
    if (data.price !== undefined && data.price !== null && data.price !== '') {
      formData.append('price', data.price);
    }
    if (
      data.priceAfterDiscount !== undefined &&
      data.priceAfterDiscount !== null &&
      data.priceAfterDiscount !== ''
    ) {
      formData.append('priceAfterDiscount', data.priceAfterDiscount);
    }

    // availableColors: comma-separated plain string, e.g. "red,blue,white"
    if (data.availableColors) {
      const colorsString = Array.isArray(data.availableColors)
        ? data.availableColors.filter(Boolean).join(',')
        : String(data.availableColors);
      if (colorsString) {
        formData.append('availableColors', colorsString);
      }
    }

    if (data.category) formData.append('category', data.category);
    if (data.subCategory) formData.append('subCategory', data.subCategory);
    if (data.brand) formData.append('brand', data.brand);

    // imageCover: single file
    if (data.imageCover && data.imageCover instanceof File) {
      formData.append('imageCover', data.imageCover);
    }

    // images: multiple files, up to 5
    if (Array.isArray(data.images)) {
      data.images.forEach((file) => {
        if (file instanceof File) {
          formData.append('images', file);
        }
      });
    }

    return HttpHelpers.authenticatedAxios
      .post('/products', formData)
      .then((response) => response.data);
  },

  // 4. Update a product (admin only, multipart/form-data, send only changed/provided)
  updateProduct: (productId, data) => {
    const formData = new FormData();

    if (data.title !== undefined && data.title !== null) {
      formData.append('title', data.title);
    }
    if (data.description !== undefined && data.description !== null) {
      formData.append('description', data.description);
    }
    if (data.quantity !== undefined && data.quantity !== null && data.quantity !== '') {
      formData.append('quantity', data.quantity);
    }
    if (data.price !== undefined && data.price !== null && data.price !== '') {
      formData.append('price', data.price);
    }
    if (
      data.priceAfterDiscount !== undefined &&
      data.priceAfterDiscount !== null &&
      data.priceAfterDiscount !== ''
    ) {
      formData.append('priceAfterDiscount', data.priceAfterDiscount);
    }

    // availableColors: comma-separated plain string
    if (data.availableColors !== undefined && data.availableColors !== null) {
      const colorsString = Array.isArray(data.availableColors)
        ? data.availableColors.filter(Boolean).join(',')
        : String(data.availableColors);
      formData.append('availableColors', colorsString);
    }

    if (data.category) formData.append('category', data.category);
    if (data.subCategory) formData.append('subCategory', data.subCategory);
    if (data.brand) formData.append('brand', data.brand);

    // imageCover: only append if a new File is attached
    if (data.imageCover && data.imageCover instanceof File) {
      formData.append('imageCover', data.imageCover);
    }

    // images: only append new Files attached
    if (Array.isArray(data.images)) {
      data.images.forEach((file) => {
        if (file instanceof File) {
          formData.append('images', file);
        }
      });
    }

    return HttpHelpers.authenticatedAxios
      .patch(`/products/${productId}`, formData)
      .then((response) => response.data);
  },

  // 5. Delete a product
  deleteProduct: (productId) =>
    HttpHelpers.authenticatedAxios
      .delete(`/products/${productId}`)
      .then((response) => response.data),
};

export default ProductApiEndpoints;
