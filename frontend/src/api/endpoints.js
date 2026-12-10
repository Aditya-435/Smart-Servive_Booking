import api from './axios';
const body = promise => promise.then(res => res.data);
export const authApi = {
  register: payload => body(api.post('/auth/register', payload)),
  login: payload => body(api.post('/auth/login', payload)),
  me: () => body(api.get('/auth/me'))
};
export const serviceApi = {
  list: params => body(api.get('/services', {
    params
  })),
  categories: () => body(api.get('/services/categories')),
  get: id => body(api.get(`/services/${id}`)),
  create: payload => body(api.post('/services', payload)),
  update: (id, payload) => body(api.put(`/services/${id}`, payload)),
  remove: id => body(api.delete(`/services/${id}`))
};
export const bookingApi = {
  availability: (service, date) => body(api.get('/bookings/availability', {
    params: {
      service,
      date
    }
  })),
  create: payload => body(api.post('/bookings', payload)),
  mine: params => body(api.get('/bookings/my', {
    params
  })),
  get: id => body(api.get(`/bookings/${id}`)),
  cancel: id => body(api.patch(`/bookings/${id}/cancel`)),
  all: params => body(api.get('/bookings', {
    params
  })),
  updateStatus: (id, status, note) => body(api.patch(`/bookings/${id}/status`, {
    status,
    note
  }))
};
export const dashboardApi = {
  stats: () => body(api.get('/dashboard/stats'))
};
