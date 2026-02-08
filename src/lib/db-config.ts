export type DbType = 'weaviate' | 'qdrant';

export interface DbConfig {
  dbType: DbType;
  weaviateUrl: string;
  weaviateApiKey?: string;
  weaviateUsername?: string;
  weaviatePassword?: string;
  qdrantUrl: string;
  qdrantApiKey?: string;
  qdrantUsername?: string;
  qdrantPassword?: string;
}

export const DEFAULT_DB_CONFIG: DbConfig = {
  dbType: 'weaviate',
  weaviateUrl: 'http://localhost:8080',
  weaviateApiKey: '',
  weaviateUsername: '',
  weaviatePassword: '',
  qdrantUrl: 'http://localhost:6333',
  qdrantApiKey: '',
  qdrantUsername: '',
  qdrantPassword: ''
};

export const DB_COOKIE_KEYS = {
  dbType: 'db-type',
  weaviateUrl: 'weaviate-url',
  weaviateApiKey: 'weaviate-api-key',
  weaviateUsername: 'weaviate-username',
  weaviatePassword: 'weaviate-password',
  qdrantUrl: 'qdrant-url',
  qdrantApiKey: 'qdrant-api-key',
  qdrantUsername: 'qdrant-username',
  qdrantPassword: 'qdrant-password'
} as const;

export function normalizeDbType(value?: string): DbType {
  return value === 'qdrant' ? 'qdrant' : 'weaviate';
}

export function parseCookieHeader(cookieHeader?: string | null): Record<string, string> {
  const cookies: Record<string, string> = {};
  if (!cookieHeader) return cookies;

  for (const part of cookieHeader.split(';')) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const [rawKey, ...rest] = trimmed.split('=');
    if (!rawKey) continue;
    const key = decodeURIComponent(rawKey);
    const value = decodeURIComponent(rest.join('='));
    cookies[key] = value;
  }

  return cookies;
}

export function sanitizeConfig(input: Partial<DbConfig>): DbConfig {
  return {
    dbType: normalizeDbType(input.dbType),
    weaviateUrl: (input.weaviateUrl ?? DEFAULT_DB_CONFIG.weaviateUrl).trim(),
    weaviateApiKey: (input.weaviateApiKey ?? '').trim(),
    weaviateUsername: (input.weaviateUsername ?? '').trim(),
    weaviatePassword: (input.weaviatePassword ?? '').trim(),
    qdrantUrl: (input.qdrantUrl ?? DEFAULT_DB_CONFIG.qdrantUrl).trim(),
    qdrantApiKey: (input.qdrantApiKey ?? '').trim(),
    qdrantUsername: (input.qdrantUsername ?? '').trim(),
    qdrantPassword: (input.qdrantPassword ?? '').trim()
  };
}

export function getConfigFromCookieHeader(cookieHeader?: string | null) {
  const cookies = parseCookieHeader(cookieHeader);
  const dbType = normalizeDbType(cookies[DB_COOKIE_KEYS.dbType]);

  const config: DbConfig = {
    dbType,
    weaviateUrl: cookies[DB_COOKIE_KEYS.weaviateUrl] || DEFAULT_DB_CONFIG.weaviateUrl,
    weaviateApiKey: cookies[DB_COOKIE_KEYS.weaviateApiKey] || '',
    weaviateUsername: cookies[DB_COOKIE_KEYS.weaviateUsername] || '',
    weaviatePassword: cookies[DB_COOKIE_KEYS.weaviatePassword] || '',
    qdrantUrl: cookies[DB_COOKIE_KEYS.qdrantUrl] || DEFAULT_DB_CONFIG.qdrantUrl,
    qdrantApiKey: cookies[DB_COOKIE_KEYS.qdrantApiKey] || '',
    qdrantUsername: cookies[DB_COOKIE_KEYS.qdrantUsername] || '',
    qdrantPassword: cookies[DB_COOKIE_KEYS.qdrantPassword] || ''
  };

  const hasConfig = Boolean(
    cookies[DB_COOKIE_KEYS.dbType] ||
    cookies[DB_COOKIE_KEYS.weaviateUrl] ||
    cookies[DB_COOKIE_KEYS.qdrantUrl]
  );

  return { config, hasConfig, cookies };
}
