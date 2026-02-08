import { NextResponse } from 'next/server';
import { DB_COOKIE_KEYS, getConfigFromCookieHeader, sanitizeConfig } from '@/lib/db-config';

const cookieOptions = {
  httpOnly: false,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
  maxAge: 60 * 60 * 24 * 30 // 30 days
};

export async function GET(request: Request) {
  const { config, hasConfig } = getConfigFromCookieHeader(request.headers.get('cookie'));
  return NextResponse.json({
    hasConfig,
    config: {
      dbType: config.dbType,
      weaviateUrl: config.weaviateUrl,
      qdrantUrl: config.qdrantUrl,
      hasWeaviateApiKey: Boolean(config.weaviateApiKey),
      hasQdrantApiKey: Boolean(config.qdrantApiKey)
    }
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const config = sanitizeConfig(body ?? {});

    const missingSelectedUrl = config.dbType === 'weaviate'
      ? !config.weaviateUrl
      : !config.qdrantUrl;

    if (missingSelectedUrl) {
      return NextResponse.json(
        { error: 'The selected database URL is required.' },
        { status: 400 }
      );
    }

    const response = NextResponse.json({ success: true, config: { dbType: config.dbType } });

    response.cookies.set(DB_COOKIE_KEYS.dbType, config.dbType, cookieOptions);
    response.cookies.set(DB_COOKIE_KEYS.weaviateUrl, config.weaviateUrl, cookieOptions);
    response.cookies.set(DB_COOKIE_KEYS.weaviateApiKey, config.weaviateApiKey || '', cookieOptions);
    response.cookies.set(DB_COOKIE_KEYS.weaviateUsername, config.weaviateUsername || '', cookieOptions);
    response.cookies.set(DB_COOKIE_KEYS.weaviatePassword, config.weaviatePassword || '', cookieOptions);
    response.cookies.set(DB_COOKIE_KEYS.qdrantUrl, config.qdrantUrl, cookieOptions);
    response.cookies.set(DB_COOKIE_KEYS.qdrantApiKey, config.qdrantApiKey || '', cookieOptions);
    response.cookies.set(DB_COOKIE_KEYS.qdrantUsername, config.qdrantUsername || '', cookieOptions);
    response.cookies.set(DB_COOKIE_KEYS.qdrantPassword, config.qdrantPassword || '', cookieOptions);

    return response;
  } catch (error) {
    console.error('Failed to save DB config:', error);
    return NextResponse.json(
      { error: 'Failed to save database configuration.' },
      { status: 500 }
    );
  }
}
