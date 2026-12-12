import { http } from './http';
import type { AuthResponse } from './types';

export function loginRequest(email: string, password: string): Promise<AuthResponse> {
  return http<AuthResponse>('/login', { method: 'POST', body: { email, password } });
}