import { CONSTITUTIONS, STATES } from "@/lib/india";

/** The vendor form's shape as far as auto-fill cares: flat string fields plus a bank object. */
export type Fillable = { [k: string]: unknown; bank: Record<string, string> };

/**
 * Offline part of "Auto-fill form": fills only EMPTY fields, first from what sales already captured
 * (`known`), then from what the vendor typed: GSTIN → PAN and state, PAN → business type when only
 * one type fits, legal name → account holder. Returns a copy and how many fields it filled.
 */
export function fillOffline<T extends Fillable>(form: T, known: Record<string, string>): { next: T; filled: number } {
  const next = { ...form, bank: { ...form.bank } } as T;
  const flat = next as Record<string, unknown>;
  let filled = 0;
  const put = (k: string, v?: string | null) => {
    if (v && !flat[k]) {
      flat[k] = v;
      filled++;
    }
  };

  for (const [k, v] of Object.entries(known)) if (k !== "bank" && k in form) put(k, v);

  const gstin = String(next.gstin ?? "");
  if (/^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]Z[A-Z0-9]$/.test(gstin)) {
    put("pan", gstin.slice(2, 12));
    if (STATES.some((s) => s.code === gstin.slice(0, 2))) put("state", gstin.slice(0, 2));
  }
  const pan = String(next.pan ?? "");
  const byPan = CONSTITUTIONS.filter((c) => c.panType === pan[3]);
  if (/^[A-Z]{5}\d{4}[A-Z]$/.test(pan) && byPan.length === 1) put("constitution", byPan[0].value);
  if (!next.bank.account_holder && next.legal_name) {
    next.bank.account_holder = String(next.legal_name);
    filled++;
  }
  return { next, filled };
}
