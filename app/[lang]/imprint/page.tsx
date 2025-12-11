import { getDictionary } from "../../../get-dictionary";
import { LegalPageLayout } from "../../../components/layout/LegalPageLayout";

export default async function ImprintPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict: any = await getDictionary(lang);

  return (
    // ÄNDERUNG: dict?.legal_pages?.imprint_title || "Fallback"
    // Das Fragezeichen verhindert den Absturz, wenn 'legal_pages' noch nicht geladen ist.
    <LegalPageLayout title={dict?.legal_pages?.imprint_title || "Impressum"}>
      
      <p><strong>Angaben gemäß § 5 TMG</strong></p>
      <p>
        NaturePort GmbH<br />
        Musterstraße 1<br />
        20095 Hamburg<br />
        Germany
      </p>

      {/* ... Rest des Inhalts ... */}

    </LegalPageLayout>
  );
}