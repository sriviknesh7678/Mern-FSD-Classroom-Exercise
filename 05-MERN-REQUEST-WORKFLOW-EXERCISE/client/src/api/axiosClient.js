import axios from "axios";

const axiosClient = axios.create({
  baseURL: "/api",
});

let unauthorizedHandler = null;

export const setUnauthorizedHandler = (handler) => {
  unauthorizedHandler = handler;
};

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url || "";
    const skipAuthRedirect = error.config?.skipAuthRedirect === true;

    const isSkippedAuthEndpoint =
      url.includes("/auth/login") ||
      url.includes("/auth/register") ||
      url.includes("/auth/logout");

    if (
      status === 401 &&
      !skipAuthRedirect &&
      !isSkippedAuthEndpoint &&
      unauthorizedHandler
    ) {
      const backendMessage = error.response?.data?.message;
      const message =
        backendMessage === "Invalid token"
          ? "Invalid token"
          : "Session expired. Please log in again.";
      unauthorizedHandler(message);
    }

    return Promise.reject(error);
  }
);

export default axiosClient;
