import axios, { AxiosError, type AxiosInstance } from 'axios';

import type { ApiError } from './types';

interface EnvelopeLike {
  code?: string | number;
  message?: string;
  data?: unknown;
  errors?: Array<{ field?: string; detail?: string }>;
}

const AUTH_TOKEN_STORAGE_KEY = 'askleave.auth.token';

const normalizeError = (error: AxiosError): ApiError => {
  const responseData = error.response?.data as EnvelopeLike | { message?: string } | undefined;
  const responseMessage = responseData && 'message' in responseData ? responseData.message : undefined;
  const responseCode = responseData && 'code' in responseData ? String(responseData.code) : error.code;

  return {
    code: responseCode,
    message: responseMessage ?? error.message ?? 'Request failed',
    status: error.response?.status,
  };
};

const isEnvelopeLike = (value: unknown): value is EnvelopeLike => {
  return typeof value === 'object' && value !== null && 'code' in value && 'message' in value && 'data' in value;
};

const createHttpClient = (): AxiosInstance => {
  const client = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL ?? '',
    timeout: 10000,
  });

  client.interceptors.request.use((config) => {
    const token = localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  });

  client.interceptors.response.use(
    (response) => {
      if (!isEnvelopeLike(response.data)) {
        return response;
      }

      if (String(response.data.code) !== '0') {
        const apiError: ApiError = {
          code: String(response.data.code ?? ''),
          message: response.data.message ?? 'Request failed',
          status: response.status,
        };

        return Promise.reject(apiError);
      }

      return {
        ...response,
        data: response.data.data,
      };
    },
    (error: AxiosError) => Promise.reject(normalizeError(error)),
  );

  return client;
};

export const httpClient = createHttpClient();