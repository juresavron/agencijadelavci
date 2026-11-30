/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_MARKET_BA_DOMAIN?: string;
  readonly VITE_MARKET_RS_DOMAIN?: string;
  readonly VITE_MARKET_SI_DOMAIN?: string;
  readonly VITE_MARKET_BA_LIVE?: string;
  readonly VITE_MARKET_RS_LIVE?: string;
  readonly VITE_MARKET_SI_LIVE?: string;
  readonly VITE_PREVIEW_HOSTS?: string;
}

interface ImportMeta { readonly env: ImportMetaEnv }
