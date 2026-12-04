import { DEFAULT_TIMEOUT_MS } from './const';
import { ApiError, HttpClient, RequestConfig } from './types';

export function createApiError(
  code: string,
  message: string,
  status?: number,
): ApiError {
  return { code, message, status };
}

export function createHttpClient(baseUrl: string): HttpClient {
  const normalizedBaseUrl = baseUrl.replace(/\/+$/, '');

  return {
    async request<TResponse, TBody = unknown>(
      path: string,
      config: RequestConfig<TBody> = {},
    ): Promise<TResponse> {
      const { method = 'GET', headers = {}, body, timeoutMs = DEFAULT_TIMEOUT_MS } = config;
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

      try {
        const response = await fetch(`${normalizedBaseUrl}${path}`, {
          method,
          headers: {
            'Content-Type': 'application/json',
            ...headers,
          },
          body: body !== undefined ? JSON.stringify(body) : undefined,
          signal: controller.signal,
        });

        if (!response.ok) {
          throw createApiError(
            'HTTP_ERROR',
            `Request failed with status ${response.status}`,
            response.status,
          );
        }

        return (await response.json()) as TResponse;
      } catch (error) {
        if (error && typeof error === 'object' && 'code' in error) {
          throw error;
        }
        throw createApiError('NETWORK_ERROR', 'Network request failed');
      } finally {
        clearTimeout(timeoutId);
      }
    },
  };
}
