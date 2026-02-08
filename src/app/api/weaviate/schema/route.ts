import { NextResponse } from 'next/server';
import { getWeaviateServiceFromRequest } from '@/lib/db-server';

export async function GET(request: Request) {
  try {
    const { service, hasConfig } = getWeaviateServiceFromRequest(request);

    if (!hasConfig) {
      return NextResponse.json({ schema: null, error: 'Database configuration required' }, { status: 400 });
    }

    const schema = await service.getSchema();
    return NextResponse.json({ schema });
  } catch (error) {
    console.error('Error fetching schema:', error);
    return NextResponse.json({ schema: null, error: 'Failed to fetch schema' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { service, hasConfig } = getWeaviateServiceFromRequest(request);

    if (!hasConfig) {
      return NextResponse.json({ success: false, error: 'Database configuration required' }, { status: 400 });
    }

    const result = await service.createClass(body);
    return NextResponse.json({ success: true, result });
  } catch (error) {
    console.error('Error creating class:', error);
    return NextResponse.json({ success: false, error: 'Failed to create class' }, { status: 500 });
  }
}
