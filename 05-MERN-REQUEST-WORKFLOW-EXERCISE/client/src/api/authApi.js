import axiosClient from "./axiosClient";

export const register = (payload) => {
  return axiosClient.post("/auth/register", payload);
};

export const login = (payload) => {
  return axiosClient.post("/auth/login", payload);
};

export const me = (config = {}) => {
  return axiosClient.get("/auth/me", config);
};

export const logout = () => {
  return axiosClient.post("/auth/logout");
};
