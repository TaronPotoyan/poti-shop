export const env = {
  useMockApi: import.meta.env.VITE_USE_MOCK_API !== 'false',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api',
  featureAiTryOn: import.meta.env.VITE_FEATURE_AI_TRY_ON === 'true',
};
