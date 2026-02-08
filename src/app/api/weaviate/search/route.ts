import { NextResponse } from 'next/server';
import { getDbServiceFromRequest } from '@/lib/db-server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { className, query, limit = 10 } = body;
    
    if (!className || !query) {
      return NextResponse.json({ error: 'className and query are required' }, { status: 400 });
    }

    const { service, config, hasConfig } = getDbServiceFromRequest(request);

    if (!hasConfig) {
      return NextResponse.json({ results: [], error: 'Database configuration required' }, { status: 400 });
    }

    // For text search, convert to vector search for Qdrant if needed
    let results;
    if (config.dbType === 'qdrant') {
      // For now, we'll just return empty results for Qdrant text search
      // In a real implementation, you'd convert text to vectors using an embedding model
      results = [];
    } else {
      results = await service.searchObjects(className, query, limit);
    }
    
    return NextResponse.json({ results });
  } catch (error) {
    console.error('Error searching objects:', error);
    return NextResponse.json({ results: [], error: 'Search failed' }, { status: 500 });
  }
}
