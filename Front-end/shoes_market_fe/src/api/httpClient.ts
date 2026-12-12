import { i18n } from '@/i18n/i18n';
import { env } from '@/config/env';
import { ApiError } from './apiError';
import { useAuthStore } from '@/store/authStore';
import type { HttpMethod } from './mock/mockTypes';
import { handleMockRequest } from './mock/mockServer';

type QueryValue =
  string | number | boolean | undefined | null | (string | number)[];

interface RequestOptions {
  query?: Record<string, QueryValue>;
  body?: unknown;
}

const serializeQuery = (query: Record<string, QueryValue> = {}) =>
  Object.fromEntries(
    Object.entries(query)
      .filter(
        ([, value]) =>
          value !== undefined &&
          value !== null &&
          value !== '' &&
          !(Array.isArray(value) && !value.length),
      )
      .map(([key, value]) => [
        key,
        Array.isArray(value) ? value.join(',') : String(value),
      ]),
  ) as Record<string, string>;

const request = async <T>(
  method: HttpMethod,
  path: string,
  { query, body }: RequestOptions = {},
) => {
  const token = useAuthStore.getState().token;
  const serializedQuery = serializeQuery(query);

  if (env.useMockApi) {
    return handleMockRequest<T>({
      method,
      path,
      query: serializedQuery,
      body,
      token,
    });
  }

  const searchParams = new URLSearchParams(serializedQuery).toString();
  const response = await fetch(
    `${env.apiBaseUrl}${path}${searchParams ? `?${searchParams}` : ''}`,
    {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Accept-Language': i18n.language,
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    },
  );

  const data =
    response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(
      (data as { message?: string } | null)?.message ?? response.statusText,
      response.status,
    );
  }
  return data as T;
};

export const httpClient = {
  get: <T>(path: string, query?: RequestOptions['query']) =>
    request<T>('GET', path, { query }),
  post: <T>(path: string, body?: unknown) => request<T>('POST', path, { body }),
  patch: <T>(path: string, body?: unknown) =>
    request<T>('PATCH', path, { body }),
  put: <T>(path: string, body?: unknown) => request<T>('PUT', path, { body }),
  delete: <T>(path: string) => request<T>('DELETE', path),
};
