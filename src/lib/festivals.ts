/** A festival call is open when its submission deadline is today or later (by calendar date). */
export function isCallOpen(deadline: string | null | undefined, today: Date = new Date()): boolean {
  if (!deadline) return false;
  const pad = (n: number) => String(n).padStart(2, "0");
  const todayStr = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
  return deadline.slice(0, 10) >= todayStr;
}
