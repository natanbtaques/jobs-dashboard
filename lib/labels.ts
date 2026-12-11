import type { JobStatus, JobTrack, Market, RejectionReason } from "@/lib/types";

export const MARKET_LABEL: Record<Market, string> = { brazil: "Brasil", international: "Exterior" };
export const STATUS_LABEL: Record<JobStatus, string> = { new: "Nova", applied: "Candidatei", ignored: "Ignorei" };
export const TRACK_LABEL: Record<JobTrack, string> = {
  frontend: "Frontend",
  backend: "Backend",
  fullstack: "Fullstack",
};
export const REJECTION_LABEL: Record<RejectionReason, string> = {
  no_keywords: "Sem palavras-chave",
  below_min_score: "Nota abaixo de 30",
};

const dateTime = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "America/Cuiaba",
});
const dayMonth = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", timeZone: "UTC" });

export function formatDateTime(iso: string): string {
  return dateTime.format(new Date(iso));
}

export function formatWeek(isoDate: string): string {
  return dayMonth.format(new Date(`${isoDate}T00:00:00Z`));
}

export function formatPoints(points: number): string {
  return points > 0 ? `+${points}` : String(points);
}
