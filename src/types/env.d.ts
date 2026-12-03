/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_TARGET_MODE?: 'demo' | 'custom';
  readonly VITE_MIND_TARGET_URL?: string;
  readonly VITE_DEMO_TARGET_IMAGE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
