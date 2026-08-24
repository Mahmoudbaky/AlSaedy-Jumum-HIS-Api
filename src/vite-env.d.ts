/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL this app's own requests go to, including the /api/<version> prefix. */
  readonly VITE_API_BASE_URL?: string;
  /** Base URL printed in the docs and code samples. Falls back to VITE_API_BASE_URL. */
  readonly VITE_API_DOCS_BASE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
