'use client';

import { useAuth } from '../../hooks/useAuth';
import { useRouter, usePathname } from 'next/navigation';

export default function CompanyDashboardPage() {
  const { authenticated, dbUser } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const lang = pathname.split('/')[1] || 'de';

  if (!authenticated) {
    return <div>Bitte zuerst einloggen…</div>;
  }

  if (!dbUser) {
    return <div>Lade Benutzerdaten…</div>;
  }

  const memberships = dbUser.memberships ?? [];

  // Wenn der User doch noch keine Firma hat, zurück ins Onboarding
  if (memberships.length === 0) {
    router.push(`/${lang}/onboarding`);
    return null;
  }

  // Für den Anfang: wir nehmen die erste Organisation
  const primaryMembership = memberships[0];
  const organization = primaryMembership.organization;

  return (
    <main className="min-h-screen px-6 py-10 bg-gray-50 text-slate-900">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">
          Firmen-Dashboard
        </h1>

        <section className="mb-6 p-4 rounded-lg bg-white shadow">
          <h2 className="text-xl font-semibold mb-2">
            Organisation
          </h2>
          <p>
            <strong>Name:</strong> {organization?.name}
          </p>
          <p>
            <strong>USt-ID:</strong> {organization?.vatId || 'nicht hinterlegt'}
          </p>
          <p>
            <strong>Status:</strong> {organization?.status || 'PENDING'}
          </p>
          <p>
            <strong>Deine Rolle:</strong> {primaryMembership.role}
          </p>
        </section>

        <section className="p-4 rounded-lg bg-white shadow">
          <h2 className="text-xl font-semibold mb-2">
            Nächste Schritte
          </h2>
          <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
            <li>Organisation ist jetzt als Container für alle Assets angelegt.</li>
            <li>Später: Projekte/Assets anlegen und immer der Organisation zuordnen.</li>
            <li>Später: weitere Teammitglieder einladen (Memberships verwalten).</li>
          </ul>
        </section>
      </div>
    </main>
  );
}
