import { createWeaviateService } from './weaviate';
import { createQdrantService } from './qdrant';
import { getConfigFromCookieHeader } from './db-config';

export function getDbServiceFromRequest(request: Request) {
  const { config, hasConfig } = getConfigFromCookieHeader(request.headers.get('cookie'));
  const service = config.dbType === 'qdrant'
    ? createQdrantService({
        url: config.qdrantUrl,
        apiKey: config.qdrantApiKey,
        username: config.qdrantUsername,
        password: config.qdrantPassword
      })
    : createWeaviateService({
        url: config.weaviateUrl,
        apiKey: config.weaviateApiKey,
        username: config.weaviateUsername,
        password: config.weaviatePassword
      });

  return { service, config, hasConfig };
}

export function getWeaviateServiceFromRequest(request: Request) {
  const { config, hasConfig } = getConfigFromCookieHeader(request.headers.get('cookie'));
  const service = createWeaviateService({
    url: config.weaviateUrl,
    apiKey: config.weaviateApiKey,
    username: config.weaviateUsername,
    password: config.weaviatePassword
  });
  return { service, config, hasConfig };
}
