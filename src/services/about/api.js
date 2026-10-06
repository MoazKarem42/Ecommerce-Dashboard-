import HttpHelpers from '../helpers';

const AboutApiEndpoints = {
  // 1. List all about documents
  getAllAbout: () =>
    HttpHelpers.authenticatedAxios.get('/about').then((response) => response.data),

  // 2. View one about document
  getAboutById: (aboutId) =>
    HttpHelpers.authenticatedAxios
      .get(`/about/${aboutId}`)
      .then((response) => response.data),

  // 3. Create an about document (max 3 documents enforced by backend)
  createAbout: (data) =>
    HttpHelpers.authenticatedAxios
      .post('/about', {
        title: data.title,
        description: data.description,
      })
      .then((response) => response.data),

  // 4. Batch replace all 3 documents
  batchReplaceAbout: (items) =>
    HttpHelpers.authenticatedAxios
      .put('/about', items)
      .then((response) => response.data),

  // 5. Update an about document (PATCH or PUT)
  updateAbout: (aboutId, data) =>
    HttpHelpers.authenticatedAxios
      .patch(`/about/${aboutId}`, {
        title: data.title,
        description: data.description,
      })
      .then((response) => response.data),

  // 6. Delete an about document
  deleteAbout: (aboutId) =>
    HttpHelpers.authenticatedAxios
      .delete(`/about/${aboutId}`)
      .then((response) => response.data),
};

export default AboutApiEndpoints;
