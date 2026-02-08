import { NextResponse } from 'next/server';
import { getWeaviateServiceFromRequest } from '@/lib/db-server';

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ className: string }> }
) {
  try {
    const { className } = await params;
    const { service, hasConfig } = getWeaviateServiceFromRequest(request);

    if (!hasConfig) {
      return NextResponse.json({ success: false, error: 'Database configuration required' }, { status: 400 });
    }

    await service.deleteClass(className);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting class:', error);
    return NextResponse.json({ success: false, error: 'Failed to delete class' }, { status: 500 });
  }
}
