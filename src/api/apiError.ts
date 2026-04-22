import type { ApiError } from './types';

const DEFAULT_ERROR_MESSAGE = 'Request failed';

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === 'object' && value !== null;
};

export const isApiErrorLike = (error: unknown): error is ApiError => {
  return isRecord(error) && typeof error.message === 'string';
};

export const getApiErrorMessage = (error: unknown, fallback = DEFAULT_ERROR_MESSAGE): string => {
  if (isApiErrorLike(error)) {
    return error.message;
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
};

export const getApiErrorStatus = (error: unknown): number | undefined => {
  if (!isRecord(error)) {
    return undefined;
  }

  return typeof error.status === 'number' ? error.status : undefined;
};

export const isApiErrorStatus = (error: unknown, status: number): boolean => {
  return getApiErrorStatus(error) === status;
};