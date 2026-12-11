import "server-only";

export const PAGE_SIZE = 25;
export const API_TIMEOUT_MS = 15_000;
export const SESSION_MAX_AGE_S = 7 * 24 * 60 * 60;
export const FAILED_LOGIN_DELAY_MS = 1_000;

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable ${name}`);
  return value;
}

export function apiConfig(): { url: string; key: string } {
  return { url: required("ANALYZER_API_URL").replace(/\/+$/, ""), key: required("ANALYZER_API_KEY") };
}

export function dashboardPassword(): string {
  return required("DASHBOARD_PASSWORD");
}
