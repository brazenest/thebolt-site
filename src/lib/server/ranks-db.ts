/**
 * THE BOLT — old SongRank ratings (D1 `ranks`).
 *
 * Listeners rate in the Rotavox widgets now, and those ratings are kept in Rotavox. Nothing
 * writes here any more: the last rating is from 2026-12-04. The rows are kept for good, but after
 * RANK_ANONYMIZE_DAYS nothing may tie one to a listener, so the hourly cron swaps its ip_hash for
 * `anon:<id>`. The last one is due in early March 2027; once no row is left to change, this file
 * and the hourly cron (worker.ts, wrangler.jsonc) can go.
 */
import type { D1Like } from './env';

/** Days a rating stays tied to its listener's hashed address. Same as Rotavox's. */
export const RANK_ANONYMIZE_DAYS = 90;

/**
 * Anonymizes every rating cast more than RANK_ANONYMIZE_DAYS before `nowUnix`: its ip_hash
 * becomes `anon:<row id>`, unique to the row, so it can't be tied to the listener or to their
 * other ratings. Track, value and time stay. Returns how many rows it changed.
 */
export async function anonymizeOldRanks(db: D1Like, nowUnix: number): Promise<number> {
  const cutoff = nowUnix - RANK_ANONYMIZE_DAYS * 86_400;
  const res = (await db
    .prepare("UPDATE ranks SET ip_hash = 'anon:' || id WHERE created_at < ?1 AND ip_hash NOT LIKE 'anon:%'")
    .bind(cutoff)
    .run()) as { meta?: { changes?: number } } | undefined;
  return res?.meta?.changes ?? 0;
}
