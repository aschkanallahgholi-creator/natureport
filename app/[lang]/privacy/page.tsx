import { getDictionary } from "../../../get-dictionary";
import { LegalPageLayout } from "../../../components/layout/LegalPageLayout";

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict: any = await getDictionary(lang);

  return (
    // SICHERHEIT: ?. und ||
    <LegalPageLayout title={dict?.legal_pages?.privacy_title || "Privacy Policy"}>
      <p className="mb-4">Last updated: December 2025</p>
      <h3>1. General Information</h3>
      <p>Data protection text...</p>
    </LegalPageLayout>
  );
}