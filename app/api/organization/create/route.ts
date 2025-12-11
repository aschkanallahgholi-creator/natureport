import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body) {
      return NextResponse.json(
        { error: 'No body provided' },
        { status: 400 },
      );
    }

    const { keycloakId, name, vatId } = body;

    if (!keycloakId || !name) {
      return NextResponse.json(
        { error: 'keycloakId and name are required' },
        { status: 400 },
      );
    }

    // 1. User anhand der keycloakId holen
    const user = await prisma.user.findUnique({
      where: { keycloakId },
      include: {
        memberships: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found for given keycloakId' },
        { status: 404 },
      );
    }

    // Optional: verhindern, dass ein User mehrfach Firmen anlegt,
    // wenn Du das nicht willst (entkommentieren, wenn gewünscht):
    //
    // if (user.memberships.length > 0) {
    //   return NextResponse.json(
    //     { error: 'User is already a member of an organization' },
    //     { status: 400 },
    //   );
    // }

    // 2. Organization anlegen (Status: PENDING)
    const organization = await prisma.organization.create({
      data: {
        name,
        vatId,
        status: 'PENDING', // OrgStatus enum
      },
    });

    // 3. Membership als OWNER anlegen
    const membership = await prisma.membership.create({
      data: {
        role: 'OWNER', // OrgRole enum
        userId: user.id,
        organizationId: organization.id,
      },
    });

    // 4. Optional: den User mit neuer Membership zurückgeben
    const updatedUser = await prisma.user.findUnique({
      where: { id: user.id },
      include: {
        memberships: {
          include: {
            organization: true,
          },
        },
      },
    });

    return NextResponse.json({
      organization,
      membership,
      user: updatedUser,
    });
  } catch (error) {
    console.error('Organization Create Error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 },
    );
  }
}
