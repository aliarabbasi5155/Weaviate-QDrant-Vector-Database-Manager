import { NextResponse } from 'next/server';
import { getDbServiceFromRequest } from '@/lib/db-server';

export async function GET(request: Request) {
  try {
    const { service, hasConfig } = getDbServiceFromRequest(request);

    if (!hasConfig) {
      return NextResponse.json(
        { classes: [], error: 'Database configuration required' },
        { status: 400 }
      );
    }
    
    const classes = await service.getClasses();
    return NextResponse.json({ classes });
  } catch (error) {
    console.error('Error fetching classes:', error);
    return NextResponse.json({ classes: [], error: 'Failed to fetch classes' }, { status: 500 });
  }
}
