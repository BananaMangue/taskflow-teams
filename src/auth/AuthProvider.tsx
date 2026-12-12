import { useCallback, useEffect, useMemo, useReducer } from 'react';
import type { ReactNode } from 'react';
import { loginRequest } from '../api/authApi';
import { HttpError, setUnauthorizedHandler } from '../api/http';
import { clearSession, loadSession, saveSession } from '../api/session';
import { AuthContext } from './AuthContext';
import { authReducer } from './authReducer';
import type { AuthState } from './authReducer';

interface AuthProviderProps {
  children: ReactNode;
}

// Read once at startup: this is what keeps the session after F5
function createInitialState(): AuthState {
  const session = loadSession();
  if (session === null) return { status: 'anonymous' };
  return { status: 'authenticated', user: session.user, accessToken: session.accessToken };
}

function toLoginMessage(error: unknown): string {
  if (error instanceof HttpError && error.status === 400) {
    return 'Email ou mot de passe incorrect.';
  }
  if (error instanceof Error) return error.message;
  return 'Connexion impossible.';
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, dispatch] = useReducer(authReducer, null, createInitialState);

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    dispatch({ type: 'LOGIN_START' });
    try {
      const { accessToken, user } = await loginRequest(email, password);
      saveSession({ accessToken, user });
      dispatch({ type: 'LOGIN_SUCCESS', user, accessToken });
      return true;
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE', message: toLoginMessage(error) });
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    clearSession();
    dispatch({ type: 'LOGOUT' });
  }, []);

  // A 401 from any request logs the user out
  useEffect(() => {
    setUnauthorizedHandler(logout);
    return () => setUnauthorizedHandler(null);
  }, [logout]);

  const value = useMemo(() => ({ state, login, logout }), [state, login, logout]);

  return <AuthContext value={value}>{children}</AuthContext>;
}