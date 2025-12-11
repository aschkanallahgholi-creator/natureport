'use client';

import { useContext } from 'react';
import { KeycloakContext } from '../providers/KeycloakProvider';

export function useAuth() {
  const context = useContext(KeycloakContext);

  if (!context) {
    throw new Error('useAuth must be used within KeycloakProvider');
  }

  const { keycloak, dbUser } = context;
  const token: any = keycloak?.tokenParsed || {};
  const roles: string[] = token?.realm_access?.roles ?? [];

  return {
    isReady: !!keycloak,
    authenticated: !!keycloak?.authenticated,
    token: keycloak?.token,
    tokenParsed: token,

    // NEU:
    register: () => keycloak?.register(),
    // Bisher:
    login: () => keycloak?.login(),
    logout: () =>
      keycloak?.logout({
        redirectUri: window.location.origin,
      }),

    username: token?.preferred_username as string | undefined,
    email: token?.email as string | undefined,
    firstName: token?.given_name as string | undefined,
    lastName: token?.family_name as string | undefined,
    keycloakId: token?.sub as string | undefined,
    roles,

    dbUser,
    hasCompany:
      !!dbUser && Array.isArray(dbUser.memberships) && dbUser.memberships.length > 0,
  };
}
