import { getAccessToken } from './session';

const BASE_URL = import.meta.env.VITE_API_URL;

export class HttpError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}

export function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError';
}

export function isNotFound(error: unknown): boolean {
  return error instanceof HttpError && error.status === 404;
}

// Set by AuthProvider: called when the API rejects our token (401)
let unauthorizedHandler: (() => void) | null = null;

export function setUnauthorizedHandler(handler: (() => void) | null): void {
  unauthorizedHandler = handler;
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
  signal?: AbortSignal;
}

async function readErrorMessage(response: Response): Promise<string> {
  try {
    const data: unknown = await response.json();
    if (typeof data === 'string' && data !== '') return data;
  } catch {
    // empty or non-JSON body: fall back to the generic message
  }
  return `Erreur ${response.status}`;
}

export async function http<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, signal } = options;
  const token = getAccessToken();

  const headers: Record<string, string> = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token !== null) headers['Authorization'] = `Bearer ${token}`;

  let response: Response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
    });
  } catch (error) {
    if (isAbortError(error)) throw error;
    throw new HttpError(0, 'Impossible de joindre le serveur.');
  }

  if (!response.ok) {
    // A 401 while we were sending a token means it is expired or invalid
    if (response.status === 401 && token !== null) unauthorizedHandler?.();
    throw new HttpError(response.status, await readErrorMessage(response));
  }
  return (await response.json()) as T;
}