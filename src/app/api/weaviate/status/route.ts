import { NextResponse } from 'next/server';
import { getDbServiceFromRequest } from '@/lib/db-server';

export async function GET(request: Request) {
  try {
    const { service, hasConfig } = getDbServiceFromRequest(request);

    if (!hasConfig) {
      return NextResponse.json({ connected: false, error: 'Database configuration required' }, { status: 400 });
    }
    
    const connected = await service.checkConnection();
    return NextResponse.json({ connected });
  } catch (error) {
    console.error('Connection check failed:', error);
    return NextResponse.json({ connected: false, error: 'Connection failed' });
  }
}
