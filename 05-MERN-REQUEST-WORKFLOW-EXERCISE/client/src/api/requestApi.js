import axiosClient from "./axiosClient";

export const createDraft = (payload) => {
  return axiosClient.post("/requests", payload);
};

export const getMyRequests = () => {
  return axiosClient.get("/requests/my");
};

export const getAllRequests = () => {
  return axiosClient.get("/requests");
};

export const getRequestById = (id) => {
  return axiosClient.get(`/requests/${id}`);
};

export const updateDraft = (id, payload) => {
  return axiosClient.patch(`/requests/${id}`, payload);
};

export const submitDraft = (id) => {
  return axiosClient.patch(`/requests/${id}/submit`);
};

export const discardDraft = (id) => {
  return axiosClient.delete(`/requests/${id}`);
};

export const cancelRequest = (id) => {
  return axiosClient.patch(`/requests/${id}/cancel`);
};

export const decideRequest = (id, payload) => {
  return axiosClient.patch(`/requests/${id}/status`, payload);
};
