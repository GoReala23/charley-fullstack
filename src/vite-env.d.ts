/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PINEALMIND_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
