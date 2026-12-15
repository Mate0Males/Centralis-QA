/**
 * Normalizes the API base URL. The client adds the "/api/..." paths itself, so a
 * trailing "/api" or "/api/v1" (used in some templates) and trailing slashes are removed.
 */
const stripTrailingSlashes = (value: string): string => {
  let end = value.length;
  while (end > 0 && value[end - 1] === '/') {
    end--;
  }
  return value.slice(0, end);
};

export const normalizeApiUrl = (raw: string | undefined): string => {
  const cleaned = stripTrailingSlashes((raw ?? '').trim());
  const withoutApi = cleaned.replace(/\/api(?:\/v\d{1,3})?$/, '');
  return stripTrailingSlashes(withoutApi);
};

const trimSlashes = (raw: string | undefined): string => stripTrailingSlashes((raw ?? '').trim());

/**
 * Runtime configuration, resolved at build time from VITE_* variables.
 * An empty apiUrl means "same origin as the page".
 */
export const env = {
  appEnv: import.meta.env.VITE_APP_ENV ?? 'development',
  apiUrl: normalizeApiUrl(import.meta.env.VITE_API_URL),
  wsUrl: trimSlashes(import.meta.env.VITE_WS_URL),
  allowedDomain: import.meta.env.VITE_ALLOWED_DOMAIN ?? 'uce.edu.ec'
} as const;