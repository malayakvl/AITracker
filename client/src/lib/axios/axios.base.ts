import axios, {
  type AxiosInstance,
  type CreateAxiosDefaults,
  type InternalAxiosRequestConfig,
  type AxiosResponse,
  type AxiosError,
} from "axios";
import authService from "@/services/auth.service.ts";
import { ROUTES } from "@/consts/routes.const.ts";

interface RequestConfig extends InternalAxiosRequestConfig {
  _isRetry?: boolean;
}

const authInterceptor = (
  config: InternalAxiosRequestConfig,
): InternalAxiosRequestConfig => {
  const token =
    localStorage.getItem("accessToken") ||
    sessionStorage.getItem("accessToken");
  if (token) {
    config.headers.authorization = `Bearer ${token}`;
  }
  return config;
};

const onFulfilled = (response: AxiosResponse): AxiosResponse => {
  return response;
};

const onRejected = async (
  error: AxiosError,
  $host: AxiosInstance,
): Promise<AxiosResponse | void> => {
  const originalRequest = error.config as RequestConfig;

  if (!error.response) {
    return Promise.reject(error);
  }

  if (
    error.response.status === 401 &&
    originalRequest &&
    !originalRequest._isRetry &&
    !originalRequest.url?.includes("/auth/refresh")
  ) {
    originalRequest._isRetry = true;
    try {
      const refreshResponse = await authService.refresh();
      if (refreshResponse.accessToken) {
        const isRemember = localStorage.getItem("accessToken");
        if (isRemember) {
          localStorage.setItem("accessToken", refreshResponse.accessToken);
        } else {
          sessionStorage.setItem("accessToken", refreshResponse.accessToken);
        }
        if (
          originalRequest.headers &&
          typeof originalRequest.headers.set === "function"
        ) {
          originalRequest.headers.set(
            "authorization",
            `Bearer ${refreshResponse.accessToken}`,
          );
        } else if (originalRequest.headers) {
          originalRequest.headers["authorization"] =
            `Bearer ${refreshResponse.accessToken}`;
        }
        return $host.request(originalRequest);
      }
      return Promise.reject(error);
    } catch (e) {
      window.location.replace(ROUTES.LOGIN);
      return Promise.reject(error);
    }
  }
  return Promise.reject(error);
};

export const createAxiosInstance = (
  config: CreateAxiosDefaults,
): AxiosInstance => {
  return axios.create(config);
};

export const createAuthAxiosInstance = (
  config: CreateAxiosDefaults,
): AxiosInstance => {
  const instance = createAxiosInstance(config);

  instance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => authInterceptor(config),
    (error: AxiosError) => Promise.reject(error),
  );

  instance.interceptors.response.use(onFulfilled, (error: AxiosError) =>
    onRejected(error, instance),
  );

  return instance;
};
