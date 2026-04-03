import axios from "axios";

// Using relative "/api" so Vite's dev proxy forwards to http://localhost:8080
// In production set VITE_API_URL env var to your deployed backend URL
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/";
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post("/auth/register", data),
  login:    (data) => api.post("/auth/login",    data),
};

export const userAPI = {
  getMe:    ()         => api.get("/users/me"),
  updateMe: (data)     => api.put("/users/me", data),
  getById:  (id)       => api.get(`/users/${id}`),
};

export const jobAPI = {
  getAll:    (params)    => api.get("/jobs", { params }),
  getById:   (id)        => api.get(`/jobs/${id}`),
  getMatches: ()         => api.get("/jobs/matches"),
  getMyJobs:  ()         => api.get("/jobs/my"),
  create:    (data)      => api.post("/jobs", data),
  update:    (id, data)  => api.put(`/jobs/${id}`, data),
  delete:    (id)        => api.delete(`/jobs/${id}`),
};

export const applicationAPI = {
  apply:        (data)       => api.post("/applications", data),
  getMine:      ()           => api.get("/applications/my"),
  getForJob:    (jobId)      => api.get(`/applications/job/${jobId}`),
  updateStatus: (id, status) => api.patch(`/applications/${id}/status`, null, { params: { status } }),
};

export const adminAPI = {
  getAnalytics:      ()     => api.get("/admin/analytics"),
  getAllUsers:        ()     => api.get("/admin/users"),
  getUsersByRole:    (role) => api.get(`/admin/users/role/${role}`),
  toggleUserStatus:  (id)   => api.patch(`/admin/users/${id}/status`),
  deleteUser:        (id)   => api.delete(`/admin/users/${id}`),
  getAllJobs:         ()     => api.get("/admin/jobs"),
  removeJob:         (id)   => api.delete(`/admin/jobs/${id}`),
  getAllApplications: ()     => api.get("/admin/applications"),
};

export default api;
