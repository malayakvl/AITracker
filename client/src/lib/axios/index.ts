import {
  createAuthAxiosInstance,
  createAxiosInstance,
} from "@lib/axios/axios.base.ts";

export const $api = createAxiosInstance({
  baseURL: import.meta.env.VITE_API_URL + "/api",
});

export const $authApi = createAuthAxiosInstance({
  baseURL: import.meta.env.VITE_API_URL + "/api/private",
});
