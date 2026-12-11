const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatINR(value: number): string {
  return inr.format(Math.max(0, Math.round(value)));
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function addDaysISO(iso: string, days: number): string {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function rentalDays(pickup: string, drop: string): number {
  if (!pickup || !drop) return 1;
  const start = Date.parse(`${pickup}T00:00:00Z`);
  const end = Date.parse(`${drop}T00:00:00Z`);
  if (Number.isNaN(start) || Number.isNaN(end) || end <= start) return 1;
  return Math.ceil((end - start) / 86_400_000);
}

const dateFmt = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(iso: string): string {
  if (!iso) return "—";
  const ts = Date.parse(`${iso}T00:00:00Z`);
  if (Number.isNaN(ts)) return "—";
  return dateFmt.format(new Date(ts));
}
