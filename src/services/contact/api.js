import HttpHelpers from '../helpers';

const ContactApiEndpoints = {
  // 1. List all contact messages (Admin)
  getAllContacts: (params) => {
    const cleanParams = {};
    if (params?.page) cleanParams.page = params.page;
    if (params?.limit) cleanParams.limit = params.limit;
    if (params?.status) cleanParams.status = params.status;
    if (typeof params?.isRead === 'boolean') cleanParams.isRead = params.isRead;
    if (params?.search) cleanParams.search = params.search;

    return HttpHelpers.authenticatedAxios
      .get('/contact', { params: cleanParams })
      .then((response) => response.data);
  },

  // 2. View one contact message (Admin - marks isRead: true)
  getContactById: (contactId) =>
    HttpHelpers.authenticatedAxios
      .get(`/contact/${contactId}`)
      .then((response) => response.data),

  // 3. Client submit contact message
  createContact: (data) =>
    HttpHelpers.authenticatedAxios
      .post('/contact', {
        name: data.name,
        email: data.email,
        phone: data.phone,
        subject: data.subject,
        message: data.message,
      })
      .then((response) => response.data),

  // 4. Update / Reply to message (Admin)
  updateContact: (contactId, data) => {
    const payload = {};
    if (data.status !== undefined) payload.status = data.status;
    if (data.reply !== undefined) payload.reply = data.reply;
    if (data.isRead !== undefined) payload.isRead = data.isRead;

    return HttpHelpers.authenticatedAxios
      .patch(`/contact/${contactId}`, payload)
      .then((response) => response.data);
  },

  // 5. Delete contact message (Admin)
  deleteContact: (contactId) =>
    HttpHelpers.authenticatedAxios
      .delete(`/contact/${contactId}`)
      .then((response) => response.data),
};

export default ContactApiEndpoints;
