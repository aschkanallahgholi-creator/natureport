import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';
// Importiere MediaType explizit
import { OrgStatus, OrganizationType, OrgRole, MediaType } from '@prisma/client';

// Interface für die Medien-Items aus dem Frontend
interface MediaItemInput {
  type: string;
  url: string;
  isMain?: boolean;
}

async function checkKYC(taxId: string | null) {
  if (!taxId) return false;
  await new Promise((resolve) => setTimeout(resolve, 800));
  const cleanId = taxId.trim().toUpperCase();
  const regex = /^(DE|AT|CH)[0-9A-Z]{8,}$/;
  return regex.test(cleanId);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    const { 
      keycloakId, email, firstName,
      companyName, legalForm, taxId, 
      street, city, zip, country, 
      website, linkedin, instagram, description,
      mediaItems 
    } = body;

    if (!companyName || !email) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const isKycPassed = await checkKYC(taxId);

    const result = await prisma.$transaction(async (tx) => {
      
      const user = await tx.user.upsert({
        where: { email: email },
        update: { keycloakId, firstName: firstName || '' },
        create: { email, keycloakId, firstName: firstName || '' }
      });

      const org = await tx.organization.create({
        data: {
          name: companyName,
          legalForm,
          vatId: taxId,
          type: OrganizationType.DEVELOPER,
          status: isKycPassed ? OrgStatus.ACTIVE : OrgStatus.PENDING,
          street, city, zip, country,
          website, linkedin, instagram, description,
          
          members: {
            create: { userId: user.id, role: OrgRole.OWNER }
          }
        }
      });

      // Typ-Sicherer Check und Loop
      if (mediaItems && Array.isArray(mediaItems)) {
        // Wir casten das Array explizit, damit TS weiß, was drin ist
        const items = mediaItems as MediaItemInput[];

        for (const item of items) {
           let type: MediaType = MediaType.IMAGE;
           
           if (item.type === 'video') type = MediaType.VIDEO;
           if (item.type === 'youtube') type = MediaType.YOUTUBE;

           // Zugriff auf tx.companyMedia sollte jetzt funktionieren
           await tx.companyMedia.create({
             data: {
               organizationId: org.id,
               type: type,
               url: item.url,
               isMain: item.isMain || false
             }
           });
        }
      }

      return { user, org };
    });

    return NextResponse.json({ success: true, orgId: result.org.id, kyc: isKycPassed });

  } catch (error: any) {
    console.error('Onboarding Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}