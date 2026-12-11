"use server";

import { createHash, timingSafeEqual } from "node:crypto";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";

import { updateJobStatus } from "@/lib/api";
import { FAILED_LOGIN_DELAY_MS, dashboardPassword } from "@/lib/config";
import { endSession, requireSession, startSession } from "@/lib/session";
import { JOB_STATUSES, type JobStatus } from "@/lib/types";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export interface LoginState {
  error: string | null;
}

function sha256(value: string): Buffer {
  return createHash("sha256").update(value).digest();
}

export async function login(_: LoginState, formData: FormData): Promise<LoginState> {
  const password = formData.get("password");
  // Hashing first gives both sides the same length, so the comparison time says nothing about the password
  const valid = typeof password === "string" && timingSafeEqual(sha256(password), sha256(dashboardPassword()));
  if (!valid) {
    await new Promise((resolve) => setTimeout(resolve, FAILED_LOGIN_DELAY_MS));
    return { error: "Senha incorreta." };
  }
  await startSession();
  redirect("/");
}

export async function logout(): Promise<void> {
  await endSession();
  redirect("/login");
}

export async function changeStatus(jobId: string, formData: FormData): Promise<void> {
  await requireSession();
  const status = formData.get("status");
  const valid = JOB_STATUSES.find((option): option is JobStatus => option === status);
  if (!UUID.test(jobId) || !valid) return;
  await updateJobStatus(jobId, valid);
  refresh();
}
