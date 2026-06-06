import { httpClient } from './httpClient';
import type { LoginRequest, LoginResponse, RegisterRequest } from './types';

export const login = async (payload: LoginRequest): Promise<LoginResponse> => {
  const response = await httpClient.post<LoginResponse>('/api/Auth/login', {
    Username: payload.username,
    Password: payload.password,
  });

  return response.data;
};

export const register = async (payload: RegisterRequest): Promise<void> => {
  await httpClient.post<void>('/api/Auth/register', {
    Username: payload.username,
    Password: payload.password,
  });
};