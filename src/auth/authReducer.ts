import type { PublicUser } from '../api/types';

export type AuthState =
  | { status: 'anonymous' }
  | { status: 'loading' }
  | { status: 'authenticated'; user: PublicUser; accessToken: string }
  | { status: 'error'; message: string };

export type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; user: PublicUser; accessToken: string }
  | { type: 'LOGIN_FAILURE'; message: string }
  | { type: 'LOGOUT' };

export function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN_START':
      return state.status === 'authenticated' ? state : { status: 'loading' };
    case 'LOGIN_SUCCESS':
      return { status: 'authenticated', user: action.user, accessToken: action.accessToken };
    case 'LOGIN_FAILURE':
      return state.status === 'loading' ? { status: 'error', message: action.message } : state;
    case 'LOGOUT':
      return { status: 'anonymous' };
  }
}