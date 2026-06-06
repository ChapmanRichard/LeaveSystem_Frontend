import { useMutation } from '@tanstack/react-query';

import { login, register } from '@/api/authApi';
import type { LoginRequest, LoginResponse, RegisterRequest } from '@/api/types';

const AUTH_TOKEN_STORAGE_KEY = 'askleave.auth.token';

export const saveAuthToken = (token: string): void => {
  localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, token);
};

export const getAuthToken = (): string | null => {
  return localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
};

export const clearAuthToken = (): void => {
  localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
};

export const useLoginMutation = () => {
  return useMutation<LoginResponse, unknown, LoginRequest>({
    mutationFn: login,
  });
};

export const useRegisterMutation = () => {
  return useMutation<void, unknown, RegisterRequest>({
    mutationFn: register,
  });
};