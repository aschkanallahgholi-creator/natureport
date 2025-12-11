'use client';

import { ReactNode, useEffect, useState, createContext, useRef } from 'react';
import Keycloak from 'keycloak-js';
import { useRouter, usePathname } from 'next/navigation';

// Was im Context gespeichert wird
interface KeycloakContextType {
  keycloak: Keycloak | null;
  dbUser: any | null; // User aus deiner Postgres-DB
}

export const KeycloakContext = createContext<KeycloakContextType>({
  keycloak: null,
  dbUser: null,
});

// Keycloak-Konfiguration
const keycloakConfig = {
  url: 'http://localhost:8080',
  realm: 'natureport-local',
  clientId: 'frontend-local',
};

export default function KeycloakProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [dbUser, setDbUser] = useState<any | null>(null);

  const router = useRouter();
  const pathname = usePathname();

  // Merker, ob Keycloak bereits initialisiert wurde
  const isInitialized = useRef(false);

  // Keycloak-Instanz
  const keycloakRef = useRef<Keycloak | null>(null);

  useEffect(() => {
    // Öffentliche Routen, auf denen KEIN automatischer Login / SSO stattfinden soll
    const PUBLIC_PATHS = ['/', '/de', '/en', '/de/', '/en/'];

    // Wenn aktuelle Route öffentlich ist: nichts mit Keycloak machen
    if (PUBLIC_PATHS.includes(pathname || '/')) {
      setReady(true);
      return;
    }

    // Wenn Keycloak schon initialisiert wurde, nicht noch einmal
    if (isInitialized.current) {
      return;
    }
    isInitialized.current = true;

    const client = new Keycloak(keycloakConfig);
    keycloakRef.current = client;

    client
      .init({
        onLoad: 'check-sso',        // prüft nur, ob Session existiert; kein erzwungener Login
        checkLoginIframe: false,
        // optional: silentCheckSsoRedirectUri später ergänzen
      })
      .then(async (authenticated) => {
        if (authenticated) {
          const profile = await client.loadUserProfile();
          await syncWithBackend(profile, client.token);
        }
        setReady(true);
      })
      .catch((err) => {
        console.error('Keycloak Init Error:', err);
        setReady(true);
      });
  }, [pathname]);

  // Backend-Sync mit deiner API
  const syncWithBackend = async (
    profile: Keycloak.KeycloakProfile,
    token: string | undefined
  ) => {
    try {
      const res = await fetch('/api/auth/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          keycloakId: profile.id,
          email: profile.email,
          firstName: profile.firstName,
          lastName: profile.lastName,
        }),
      });

      const data = await res.json();

      if (data.user) {
        setDbUser(data.user);
        checkRouting(data.user);
      }
    } catch (error) {
      console.error('Datenbank Sync fehlgeschlagen', error);
    }
  };

  // Routing-Entscheidung nach erfolgreichem Login / Sync
  const checkRouting = (user: any) => {
    const hasCompany = user.memberships && user.memberships.length > 0;
    const currentLang = pathname?.split('/')[1] || 'de';

    // Wenn User eingeloggt ist, aber KEINE Firma hat -> Onboarding
    if (!hasCompany && !pathname?.includes('/onboarding')) {
      router.push(`/${currentLang}/onboarding`);
    }

    // Beispiel für später:
    // Wenn User Firma hat und auf Startseite ist -> Dashboard
    // if (hasCompany && pathname === `/${currentLang}`) {
    //   router.push(`/${currentLang}/dashboard`);
    // }
  };

  if (!ready) {
    // Kurzer Fallback, bis klar ist, ob wir auf einer öffentlichen Seite sind
    return (
      <div className="h-screen flex items-center justify-center">
        Lade Benutzerdaten...
      </div>
    );
  }

  return (
    <KeycloakContext.Provider value={{ keycloak: keycloakRef.current, dbUser }}>
      {children}
    </KeycloakContext.Provider>
  );
}
