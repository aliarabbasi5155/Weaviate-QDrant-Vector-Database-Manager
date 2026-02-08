import { DEFAULT_DB_CONFIG, normalizeDbType } from './db-config';

// Client-only: resolve current database type from local storage or cookie
function getCurrentDbType() {
  if (typeof window !== 'undefined') {
    // Check consolidated config first
    const rawConfig = localStorage.getItem('db-config');
    if (rawConfig) {
      try {
        const parsed = JSON.parse(rawConfig) as { dbType?: string };
        if (parsed.dbType && ['weaviate', 'qdrant'].includes(parsed.dbType)) {
          return parsed.dbType;
        }
      } catch {
        // Ignore malformed config
      }
    }

    // Legacy key
    const stored = localStorage.getItem('db-type');
    if (stored && ['weaviate', 'qdrant'].includes(stored)) {
      return stored;
    }

    // Check cookie
    const cookies = document.cookie.split(';');
    const dbTypeCookie = cookies.find(c => c.trim().startsWith('db-type='));
    if (dbTypeCookie) {
      const value = dbTypeCookie.split('=')[1];
      if (['weaviate', 'qdrant'].includes(value)) {
        return value;
      }
    }
  }
  
  return normalizeDbType(DEFAULT_DB_CONFIG.dbType);
}

// Export utility functions
export { getCurrentDbType };
