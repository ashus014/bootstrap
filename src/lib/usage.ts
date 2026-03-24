const FREE_EXPORTS_KEY = "code-images-free-exports";
const HAS_PURCHASED_KEY = "code-images-has-purchased";
const FREE_EXPORT_LIMIT = 1;

export function getRemainingFreeExports(): number {
  if (typeof window === "undefined") return FREE_EXPORT_LIMIT;
  const used = parseInt(localStorage.getItem(FREE_EXPORTS_KEY) ?? "0", 10);
  return Math.max(0, FREE_EXPORT_LIMIT - used);
}

export function hasUsedFreeExport(): boolean {
  return getRemainingFreeExports() === 0;
}

export function recordFreeExport(): void {
  if (typeof window === "undefined") return;
  const used = parseInt(localStorage.getItem(FREE_EXPORTS_KEY) ?? "0", 10);
  localStorage.setItem(FREE_EXPORTS_KEY, String(used + 1));
}

export function hasPurchased(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(HAS_PURCHASED_KEY) === "true";
}

export function setPurchased(): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(HAS_PURCHASED_KEY, "true");
}

export function canExport(): boolean {
  return hasPurchased() || getRemainingFreeExports() > 0;
}

export function isLoggedIn(): boolean {
  // TODO: Integrate with Supabase Auth
  if (typeof window === "undefined") return false;
  return localStorage.getItem("code-images-user") !== null;
}
