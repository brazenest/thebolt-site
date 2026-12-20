/**
 * THE BOLT — the key that identifies a track in the play log (Web Crypto, so it runs in Workers
 * and in Node 20+).
 */
import type { BoltNowPlaying } from './types';

/**
 * Stable key for a track: hex SHA-256 of artist, a NUL character and title, lowercased, first 32
 * characters. Every row in `plays` is keyed this way, so the recipe must not change.
 */
export async function trackKeyOf(np: Pick<BoltNowPlaying, 'artist' | 'title'>): Promise<string> {
  const basis = `${np.artist}\0${np.title}`.trim().toLowerCase();
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(basis));
  const b = new Uint8Array(digest);
  let hex = '';
  for (let i = 0; i < b.length; i++) hex += b[i].toString(16).padStart(2, '0');
  return hex.slice(0, 32);
}
