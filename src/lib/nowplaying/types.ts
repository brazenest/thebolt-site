/**
 * THE BOLT — extended now-playing contract.
 *
 * More than the network dock needs: album/year, an elapsed bar, a listener count and a
 * just-played list. All of that extends @clubfm/player's base snapshot — the dock
 * still only reads title/artist/art, so it stays station-agnostic.
 */
import type { NowPlaying, StationSnapshot, Track } from '@clubfm/player/types';

export type { Track } from '@clubfm/player/types';

export interface BoltNowPlaying extends NowPlaying {
  album?: string;
  year?: number;
}

export interface BoltSnapshot extends StationSnapshot {
  nowPlaying: BoltNowPlaying | null;
  /** Concurrent listeners, if the backend reports it. */
  listeners?: number;
}

/** `recent` IS the just-played history; this alias keeps call sites readable. */
export type HistoryTrack = Track;
