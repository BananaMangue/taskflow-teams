import { use } from 'react';
import type { PublicUser } from '../api/types';
import { AuthContext } from './AuthContext';
import type { AuthContextValue } from './AuthContext';

export function useAuth(): AuthContextValue {
  const value = use(AuthContext);
  if (value === null) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return value;
}

// For components rendered under RequireAuth, where a user always exists
export function useCurrentUser(): PublicUser {
  const { state } = useAuth();
  if (state.status !== 'authenticated') {
    throw new Error('Aucun utilisateur connecté');
  }
  return state.user;
}