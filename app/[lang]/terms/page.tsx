import { getDictionary } from "../../../get-dictionary";
import { LegalPageLayout } from "../../../components/layout/LegalPageLayout";

export default async function TermsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict: any = await getDictionary(lang);

  return (
    // SICHERHEIT: ?. und ||
    <LegalPageLayout title={dict?.legal_pages?.terms_title || "Terms of Service"}>
      <h3>1. Scope</h3>
      <p>Terms content...</p>
    </LegalPageLayout>
  );
}