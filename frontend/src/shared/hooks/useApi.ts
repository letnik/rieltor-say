import { useState, useEffect, useCallback } from 'react';
import { ApiResponse, ApiError } from '../types';
import { ApiException } from '../api';

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: ApiError | null;
}

interface UseApiOptions {
  immediate?: boolean;
  onSuccess?: (data: any) => void;
  onError?: (error: ApiError) => void;
}

export function useApi<T>(
  apiFunction: (...args: any[]) => Promise<ApiResponse<T>>,
  options: UseApiOptions = {},
): [UseApiState<T>, (...args: any[]) => Promise<void>] {
  const { immediate = false, onSuccess, onError } = options;

  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const execute = useCallback(
    async (...args: any[]) => {
      setState((prev) => ({ ...prev, loading: true, error: null }));

      try {
        const response = await apiFunction(...args);
        setState({
          data: response.data,
          loading: false,
          error: null,
        });

        if (onSuccess) {
          onSuccess(response.data);
        }
      } catch (error) {
        const apiError: ApiError =
          error instanceof ApiException
            ? {
                message: error.message,
                code: error.code,
                field: error.field,
                details: error.details,
              }
            : {
                message: error instanceof Error ? error.message : 'Unknown error',
              };

        setState({
          data: null,
          loading: false,
          error: apiError,
        });

        if (onError) {
          onError(apiError);
        }
      }
    },
    [apiFunction, onSuccess, onError],
  );

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [immediate, execute]);

  return [state, execute];
}
