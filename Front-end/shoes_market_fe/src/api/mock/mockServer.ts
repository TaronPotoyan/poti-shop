import { ApiError } from '@/api/apiError';
import { simulateLatency } from './mockHelpers';
import { aiHandlers } from './handlers/aiHandlers';
import { authHandlers } from './handlers/authHandlers';
import { userHandlers } from './handlers/userHandlers';
import { orderHandlers } from './handlers/orderHandlers';
import type { HttpMethod, MockRoute } from './mockTypes';
import { productHandlers } from './handlers/productHandlers';
import { supportHandlers } from './handlers/supportHandlers';

const routes: MockRoute[] = [
  ...productHandlers,
  ...authHandlers,
  ...userHandlers,
  ...orderHandlers,
  ...supportHandlers,
  ...aiHandlers,
];

const matchPath = (pattern: string, path: string) => {
  const patternParts = pattern.split('/').filter(Boolean);
  const pathParts = path.split('/').filter(Boolean);
  if (patternParts.length !== pathParts.length) return null;

  const params: Record<string, string> = {};
  for (const [index, part] of patternParts.entries()) {
    if (part.startsWith(':'))
      params[part.slice(1)] = decodeURIComponent(pathParts[index]);
    else if (part !== pathParts[index]) return null;
  }
  return params;
};

interface MockServerRequest {
  method: HttpMethod;
  path: string;
  query: Record<string, string | undefined>;
  body: unknown;
  token: string | null;
}

export const handleMockRequest = async <T>({
  method,
  path,
  query,
  body,
  token,
}: MockServerRequest) => {
  await simulateLatency();
  for (const route of routes) {
    if (route.method !== method) continue;
    const params = matchPath(route.path, path);
    if (params)
      return structuredClone(route.handle({ params, query, body, token })) as T;
  }
  throw new ApiError(`Mock route not found: ${method} ${path}`, 404);
};
