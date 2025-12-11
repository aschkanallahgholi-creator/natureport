import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma'; // Import aus unserer neuen Datei

export async function POST(request: Request) {
  try {
    const body = await request.json();
    // Prüfen, ob body existiert
    if (!body) {
         return NextResponse.json({ error: 'No body provided' }, { status: 400 });
    }

    const { keycloakId, email, firstName, lastName } = body;

    if (!keycloakId || !email) {
      return NextResponse.json({ error: 'Missing data' }, { status: 400 });
    }

    const user = await prisma.user.upsert({
      where: { keycloakId: keycloakId },
      update: {
        email,
        firstName,
        lastName,
      },
      create: {
        keycloakId,
        email,
        firstName,
        lastName,
      },
      include: {
        memberships: {
          include: {
            organization: true 
          }
        }
      }
    });

    return NextResponse.json({ user });
  } catch (error) {
    console.error('Sync Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}