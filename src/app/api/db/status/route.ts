import { NextResponse } from 'next/server';
import { DatabaseStatusResponse } from '@/types';
import { getDbServiceFromRequest } from '@/lib/db-server';

export async function GET(request: Request) {
  try {
    const { service, config, hasConfig } = getDbServiceFromRequest(request);

    if (!hasConfig) {
      const response: DatabaseStatusResponse & { configured: boolean } = {
        dbType: config.dbType,
        connected: false,
        configured: false,
        timestamp: new Date().toISOString(),
        error: 'Database configuration required'
      };
      return NextResponse.json(response);
    }

    const connected = await service.checkConnection();
    const response: DatabaseStatusResponse = { 
      dbType: config.dbType, 
      connected,
      timestamp: new Date().toISOString()
    };
    return NextResponse.json({ ...response, configured: true });
  } catch {
    const response: DatabaseStatusResponse = { 
      dbType: 'weaviate', 
      connected: false,
      error: 'Failed to check connection',
      timestamp: new Date().toISOString()
    };
    return NextResponse.json({ ...response, configured: false });
  }
}
