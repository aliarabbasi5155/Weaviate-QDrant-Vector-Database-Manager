import { NextResponse } from 'next/server';
import { getWeaviateServiceFromRequest } from '@/lib/db-server';

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ className: string; id: string }> }
) {
  try {
    const { className, id } = await params;
    const body = await request.json();
    const { service, hasConfig } = getWeaviateServiceFromRequest(request);

    if (!hasConfig) {
      return NextResponse.json({ success: false, error: 'Database configuration required' }, { status: 400 });
    }

    const result = await service.updateObject(id, className, body.properties);
    return NextResponse.json({ success: true, result });
  } catch (error) {
    console.error('Error updating object:', error);
    return NextResponse.json({ success: false, error: 'Failed to update object' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ className: string; id: string }> }
) {
  try {
    const { className, id } = await params;
    const { service, hasConfig } = getWeaviateServiceFromRequest(request);

    if (!hasConfig) {
      return NextResponse.json({ success: false, error: 'Database configuration required' }, { status: 400 });
    }

    await service.deleteObject(id, className);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting object:', error);
    return NextResponse.json({ success: false, error: 'Failed to delete object' }, { status: 500 });
  }
}
