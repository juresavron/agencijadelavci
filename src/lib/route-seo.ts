import type { SeoContext } from "./site";

export function routeSeoContext(context: { requestUrl?: string; preview?: boolean }): SeoContext {
  const requestUrl = context.requestUrl;
  return {
    ...(requestUrl ? { requestUrl } : {}),
    ...(context.preview && requestUrl ? { previewOrigin: new URL(requestUrl).origin } : {}),
  };
}
