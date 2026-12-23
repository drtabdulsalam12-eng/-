/* Phase 4: Offline-first cache for Map, Wishlist, Shelves, Tickets, Books */
export interface CachedEntry<T> {
  data: T;
  updatedAt: string;
}

export function saveCache<T>(key: string, data: T): void {
  const entry: CachedEntry<T> = { data, updatedAt: new Date().toISOString() };
  localStorage.setItem(`bv_cache_${key}`, JSON.stringify(entry));
}

export function loadCache<T>(key: string): CachedEntry<T> | null {
  const raw = localStorage.getItem(`bv_cache_${key}`);
  if (!raw) return null;
  try { return JSON.parse(raw) as CachedEntry<T>; } catch { return null; }
}
