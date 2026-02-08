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

    const stats = await service.getDatabaseStats();
    return NextResponse.json({ stats });
  } catch (error) {
    console.error('Error fetching database stats:', error);
    return NextResponse.json({ stats: null, error: 'Failed to fetch stats' }, { status: 500 });
  }
}
