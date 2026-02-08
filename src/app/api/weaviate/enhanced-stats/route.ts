import { NextResponse } from 'next/server';
import { getDbServiceFromRequest } from '@/lib/db-server';

export async function GET(request: Request) {
  try {
    const { service, hasConfig } = getDbServiceFromRequest(request);

    if (!hasConfig) {
      return NextResponse.json(
        { stats: null, error: 'Database configuration required' },
        { status: 400 }
      );
    }
    
    const enhancedStats = await service.getEnhancedStats();
    return NextResponse.json({ stats: enhancedStats });
  } catch (error) {
    console.error('Error fetching enhanced stats:', error);
    return NextResponse.json({ stats: null, error: 'Failed to fetch enhanced stats' }, { status: 500 });
  }
}
