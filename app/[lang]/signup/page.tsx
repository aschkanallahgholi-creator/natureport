'use client';

import { useAuth } from '../../hooks/useAuth';

export default function SignupChoicePage({ params }: { params: { lang: string } }) {
  const { register } = useAuth();

  const handleCompanySignup = () => {
    // Direkt die Keycloak-Registrierung starten
    register();
  };

  const handlePrivateSignup = () => {
    // Aktuell noch nicht unterstützt – nur Info anzeigen
    alert('Private Accounts werden in einer späteren Version unterstützt. Bitte registrieren Sie Ihr Unternehmen.');
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-4">
      <div className="w-full max-w-3xl bg-black/40 border border-white/10 rounded-3xl shadow-xl p-8 lg:p-10 backdrop-blur-md">
        <h1 className="text-3xl font-semibold mb-3">
          Konto erstellen
        </h1>
        <p className="text-sm text-white/70 mb-8 max-w-xl">
          Wählen Sie, für wen Sie ein Konto anlegen möchten. NaturePort richtet sich aktuell
          primär an Unternehmen, die Ökosystemleistungen und CO₂-Assets managen.
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Privatperson */}
          <button
            type="button"
            onClick={handlePrivateSignup}
            className="text-left rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition p-5 flex flex-col gap-2"
          >
            <span className="text-sm font-semibold text-white/80">
              Für mich privat
            </span>
            <span className="text-xs text-white/60">
              In Kürze verfügbar. Aktuell ist die Registrierung auf Unternehmenskonten beschränkt.
            </span>
            <span className="mt-3 inline-flex text-[11px] px-3 py-1 rounded-full border border-white/20 text-white/70">
              Bald verfügbar
            </span>
          </button>

          {/* Unternehmen */}
          <button
            type="button"
            onClick={handleCompanySignup}
            className="text-left rounded-2xl border border-emerald-400/60 bg-emerald-500/10 hover:bg-emerald-500/20 transition p-5 flex flex-col gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)]"
          >
            <span className="text-sm font-semibold text-emerald-300">
              Für mein Unternehmen
            </span>
            <span className="text-xs text-emerald-100/80">
              Erstellen Sie ein Unternehmenskonto, verwalten Sie Projekte und legen Sie Token-basierte
              Ökosystem-Assets direkt Ihrer Organisation zu.
            </span>
            <span className="mt-3 inline-flex text-[11px] px-3 py-1 rounded-full bg-emerald-400 text-black font-semibold">
              Empfohlen
            </span>
          </button>
        </div>
      </div>
    </main>
  );
}
