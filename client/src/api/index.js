import http from "./http.js";

export const authApi = {
  register: (payload) => http.post("/auth/register", payload).then((r) => r.data),
  login: (payload) => http.post("/auth/login", payload).then((r) => r.data),
  me: () => http.get("/auth/me").then((r) => r.data),
  updateProfile: (payload) => http.patch("/auth/profile", payload).then((r) => r.data),
  changePassword: (payload) =>
    http.patch("/auth/password", payload).then((r) => r.data),
};

export const cheesesApi = {
  list: (params = {}) => http.get("/cheeses", { params }).then((r) => r.data),
  get: (id) => http.get(`/cheeses/${id}`).then((r) => r.data),
  create: (payload) => http.post("/cheeses", payload).then((r) => r.data),
  update: (id, payload) => http.put(`/cheeses/${id}`, payload).then((r) => r.data),
  remove: (id) => http.delete(`/cheeses/${id}`).then((r) => r.data),
};

export const boardsApi = {
  list: () => http.get("/boards").then((r) => r.data),
  create: (payload) => http.post("/boards", payload).then((r) => r.data),
  update: (id, payload) => http.put(`/boards/${id}`, payload).then((r) => r.data),
  remove: (id) => http.delete(`/boards/${id}`).then((r) => r.data),
};

export const ordersApi = {
  list: (params = {}) => http.get("/orders", { params }).then((r) => r.data),
  create: (payload) => http.post("/orders", payload).then((r) => r.data),
  updateStatus: (id, status) =>
    http.patch(`/orders/${id}/status`, { status }).then((r) => r.data),
  cancel: (id) => http.patch(`/orders/${id}/cancel`).then((r) => r.data),
};

export const adminApi = {
  stats: () => http.get("/admin/stats").then((r) => r.data),
  users: (params = {}) => http.get("/admin/users", { params }).then((r) => r.data),
  createUser: (payload) => http.post("/admin/users", payload).then((r) => r.data),
  updateRole: (id, role) =>
    http.patch(`/admin/users/${id}/role`, { role }).then((r) => r.data),
  removeUser: (id) => http.delete(`/admin/users/${id}`).then((r) => r.data),
};
