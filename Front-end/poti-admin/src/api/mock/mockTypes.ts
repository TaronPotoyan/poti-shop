export type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';

export interface MockRequest {
  params: Record<string, string>;
  query: Record<string, string | undefined>;
  body: unknown;
  token: string | null;
}

export interface MockRoute {
  method: HttpMethod;
  path: string;
  handle: (request: MockRequest) => unknown;
}
