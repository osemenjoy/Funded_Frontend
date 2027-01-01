"use client";

import { useSyncExternalStore } from "react";

const API_BASE = "/api/v1";
const SESSION_KEY = "funded-auth-session";
const SESSION_EVENT = "funded-auth-session-change";

export interface RegisterRequest {
  full_name: string;
  email: string;
  password: string;
}

export interface RegisterResponse {
  id: string;
  full_name: string;
  email: string;
  is_email_verified: boolean;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface TokenResponse {
  access_token: string;
  refresh_token: string;
  token_type?: string;
  expires_in: number;
  refresh_expires_in: number;
}

export interface MessageResponse {
  message: string;
}

export interface VerifyEmailResponse {
  message: string;
  email: string;
}

export interface HealthResponse {
  status: string;
  db: string;
}

export interface AuthSession extends TokenResponse {
  email: string;
  full_name?: string;
  is_admin?: boolean;
  expires_at: number;
  refresh_expires_at: number;
}

export interface MeResponse {
  id: string;
  full_name: string;
  email: string;
  is_email_verified: boolean;
  is_admin: boolean;
}

export class ApiError extends Error {
  status: number;
  fieldErrors: Record<string, string>;
  code?: string;

  constructor(
    status: number,
    message: string,
    fieldErrors: Record<string, string> = {},
    code?: string
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
    this.code = code;
  }
}

function titleizeField(loc: (string | number)[] | undefined): string {
  const last = loc?.[loc.length - 1];
  if (typeof last !== "string" || last === "body") return "";
  return last
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function parseErrorBody(
  body: unknown,
  status: number
): { message: string; fieldErrors: Record<string, string>; code?: string } {
  const fieldErrors: Record<string, string> = {};
  if (body && typeof body === "object") {
    const record = body as Record<string, unknown>;

    // Funded API error envelope: { error: { code, message, details? } }
    if (record.error && typeof record.error === "object") {
      const envelope = record.error as {
        code?: unknown;
        message?: unknown;
        details?: unknown;
      };
      const code =
        typeof envelope.code === "string" ? envelope.code : undefined;
      const message =
        typeof envelope.message === "string"
          ? envelope.message
          : `Request failed (${status}). Please try again.`;

      if (Array.isArray(envelope.details)) {
        const messages: string[] = [];
        for (const entry of envelope.details) {
          if (!entry || typeof entry !== "object") continue;
          const detail = entry as {
            loc?: (string | number)[];
            msg?: string;
          };
          const field = titleizeField(detail.loc);
          const msg = detail.msg ?? "Invalid value";
          if (field) fieldErrors[field.toLowerCase()] = msg;
          messages.push(field ? `${field}: ${msg}` : msg);
        }
        if (messages.length > 0) {
          return { message: messages.join("; "), fieldErrors, code };
        }
      }

      return { message, fieldErrors, code };
    }

    if (typeof record.detail === "string") {
      return { message: record.detail, fieldErrors };
    }
    if (Array.isArray(record.detail)) {
      const messages: string[] = [];
      for (const entry of record.detail) {
        if (!entry || typeof entry !== "object") continue;
        const err = entry as {
          loc?: (string | number)[];
          msg?: string;
        };
        const field = titleizeField(err.loc);
        const msg = err.msg ?? "Invalid value";
        if (field) fieldErrors[field.toLowerCase()] = msg;
        messages.push(field ? `${field}: ${msg}` : msg);
      }
      return {
        message: messages.join("; ") || "Please check the form and try again.",
        fieldErrors,
      };
    }
    if (typeof record.message === "string") {
      return { message: record.message, fieldErrors };
    }
  }
  return {
    message: `Request failed (${status}). Please try again.`,
    fieldErrors,
  };
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
  accessToken?: string
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(accessToken
          ? { Authorization: `Bearer ${accessToken}` }
          : {}),
        ...(options.headers ?? {}),
      },
      cache: "no-store",
    });
  } catch {
    throw new ApiError(
      0,
      "Unable to reach the server. Check your connection and try again."
    );
  }

  const raw = await response.text();
  let parsed: unknown = null;
  if (raw) {
    try {
      parsed = JSON.parse(raw);
    } catch {
      parsed = null;
    }
  }

  if (!response.ok) {
    const { message, fieldErrors, code } = parseErrorBody(
      parsed,
      response.status
    );
    throw new ApiError(response.status, message, fieldErrors, code);
  }

  return parsed as T;
}

export function getHealth(): Promise<HealthResponse> {
  return apiRequest<HealthResponse>("/health");
}

export function getCurrentUser(accessToken?: string): Promise<MeResponse> {
  return apiRequest<MeResponse>("/auth/me", {}, accessToken);
}

export function registerUser(
  payload: RegisterRequest
): Promise<RegisterResponse> {
  return apiRequest<RegisterResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function verifyEmail(token: string): Promise<VerifyEmailResponse> {
  return apiRequest<VerifyEmailResponse>(
    `/auth/verify-email?token=${encodeURIComponent(token)}`
  );
}

export function loginUser(payload: LoginRequest): Promise<TokenResponse> {
  return apiRequest<TokenResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function refreshTokens(refreshToken: string): Promise<TokenResponse> {
  return apiRequest<TokenResponse>("/auth/refresh", {
    method: "POST",
    body: JSON.stringify({ refresh_token: refreshToken }),
  });
}

export function logoutUser(refreshToken: string): Promise<MessageResponse> {
  return apiRequest<MessageResponse>("/auth/logout", {
    method: "POST",
    body: JSON.stringify({ refresh_token: refreshToken }),
  });
}

export function resendVerification(email: string): Promise<MessageResponse> {
  return apiRequest<MessageResponse>("/auth/resend-verification", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

export function requestPasswordReset(email: string): Promise<MessageResponse> {
  return apiRequest<MessageResponse>("/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

export function resetPassword(
  token: string,
  newPassword: string
): Promise<MessageResponse> {
  return apiRequest<MessageResponse>("/auth/reset-password", {
    method: "POST",
    body: JSON.stringify({ token, new_password: newPassword }),
  });
}

// --- Client-side session storage ---

let cachedRaw: string | null | undefined;
let cachedSession: AuthSession | null = null;

function setCachedSession(raw: string | null, session: AuthSession | null) {
  cachedRaw = raw;
  cachedSession = session;
}

function readSessionRaw(): string | null {
  try {
    return window.localStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
}

function parseSession(raw: string | null): AuthSession | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<AuthSession>;
    if (
      typeof parsed.access_token !== "string" ||
      typeof parsed.refresh_token !== "string" ||
      typeof parsed.email !== "string"
    ) {
      return null;
    }
    return {
      ...(parsed as AuthSession),
      expires_at:
        typeof parsed.expires_at === "number"
          ? parsed.expires_at
          : Date.now() + (parsed.expires_in ?? 0) * 1000,
      refresh_expires_at:
        typeof parsed.refresh_expires_at === "number"
          ? parsed.refresh_expires_at
          : Date.now() + (parsed.refresh_expires_in ?? 0) * 1000,
    };
  } catch {
    return null;
  }
}

export function getAuthSession(): AuthSession | null {
  const raw = readSessionRaw();
  if (raw !== cachedRaw || (cachedRaw === undefined)) {
    setCachedSession(raw, parseSession(raw));
  }
  return cachedSession;
}

function writeSession(session: AuthSession | null) {
  try {
    if (session) {
      const raw = JSON.stringify(session);
      window.localStorage.setItem(SESSION_KEY, raw);
      setCachedSession(raw, session);
    } else {
      window.localStorage.removeItem(SESSION_KEY);
      setCachedSession(null, null);
    }
  } catch {
    // ignore storage errors
  }
  window.dispatchEvent(new Event(SESSION_EVENT));
}

export function saveAuthSession(
  tokens: TokenResponse,
  user: { email: string; full_name?: string; is_admin?: boolean }
): AuthSession {
  const existing = getAuthSession();
  const now = Date.now();
  const sameUser =
    existing && existing.email.toLowerCase() === user.email.toLowerCase();
  const session: AuthSession = {
    ...tokens,
    token_type: tokens.token_type ?? "bearer",
    email: user.email,
    full_name:
      user.full_name ?? (sameUser ? existing?.full_name : undefined),
    is_admin:
      user.is_admin ?? (sameUser ? existing?.is_admin : undefined),
    expires_at: now + tokens.expires_in * 1000,
    refresh_expires_at: now + tokens.refresh_expires_in * 1000,
  };
  writeSession(session);
  return session;
}

export function updateAuthSessionUser(user: {
  full_name?: string;
  is_admin?: boolean;
}): AuthSession | null {
  const current = getAuthSession();
  if (!current) return null;
  const next: AuthSession = {
    ...current,
    full_name: user.full_name ?? current.full_name,
    is_admin: user.is_admin ?? current.is_admin,
  };
  writeSession(next);
  return next;
}

export function clearAuthSession() {
  writeSession(null);
}

function subscribeSession(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(SESSION_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(SESSION_EVENT, callback);
  };
}

function getServerSessionSnapshot(): AuthSession | null {
  return null;
}

export function useAuthSession(): AuthSession | null {
  return useSyncExternalStore(
    subscribeSession,
    getAuthSession,
    getServerSessionSnapshot
  );
}

export async function refreshAuthSession(): Promise<AuthSession | null> {
  const current = getAuthSession();
  if (!current?.refresh_token) return null;
  try {
    const tokens = await refreshTokens(current.refresh_token);
    const now = Date.now();
    const next: AuthSession = {
      ...current,
      ...tokens,
      token_type: tokens.token_type ?? "bearer",
      expires_at: now + tokens.expires_in * 1000,
      refresh_expires_at: now + tokens.refresh_expires_in * 1000,
    };
    writeSession(next);
    return next;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      clearAuthSession();
    }
    return null;
  }
}

export async function refreshAuthSessionIfNeeded(): Promise<void> {
  const current = getAuthSession();
  if (!current) return;
  if (
    current.refresh_expires_at <= Date.now() ||
    current.expires_at - Date.now() < 60_000
  ) {
    await refreshAuthSession();
  }
}

export async function signOut(): Promise<void> {
  const current = getAuthSession();
  if (current?.refresh_token) {
    try {
      await logoutUser(current.refresh_token);
    } catch {
      // Clear the local session even if the server is unreachable.
    }
  }
  clearAuthSession();
}

export function deriveDisplayName(session: AuthSession | null): string {
  if (!session) return "Amina Khan";
  if (session.full_name?.trim()) return session.full_name.trim();
  const local = session.email.split("@")[0] ?? "Account";
  const parts = local.split(/[._-]+/).filter(Boolean);
  if (parts.length === 0) return "Account";
  return parts
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "AK";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
