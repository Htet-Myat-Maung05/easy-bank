export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface RequestConfig<TBody = unknown> {
  method?: HttpMethod;
  headers?: Record<string, string>;
  body?: TBody;
  timeoutMs?: number;
}

export interface ApiError {
  code: string;
  message: string;
  status?: number;
}

export interface HttpClient {
  request<TResponse, TBody = unknown>(
    path: string,
    config?: RequestConfig<TBody>,
  ): Promise<TResponse>;
}
