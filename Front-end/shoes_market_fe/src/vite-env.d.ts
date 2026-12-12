interface ImportMetaEnv {
  readonly VITE_USE_MOCK_API?: string;
  readonly VITE_API_BASE_URL?: string;
  readonly VITE_FEATURE_AI_TRY_ON?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
