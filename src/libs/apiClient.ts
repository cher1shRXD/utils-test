import { createApiClient } from "@cher1shrxd/api-client";

export const apiclient = createApiClient({
  baseURL: "https://jsonplaceholder.typicode.com",

  timeout: 10000,
  headers: {
    "X-Custom-Header": "value",
  },
  withCredentials: true,
  debug: true,

  serverCookieConfig: {
    cookieNames: ["SESSION", "SESSION-LOCAL"],
    redirectPath: "/login",
  },

  interceptors: {
    onRequest: (config) => {
      const token = "hihihihihi";
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    onResponse: (response) => {
      console.log("Response received:", response);
      return response;
    },
    onResponseError: (error) => {
      return Promise.reject(error);
    },
  },
});