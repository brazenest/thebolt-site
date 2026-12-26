/**
 * THE BOLT — keeps the Rotavox widgets on what the listener hears.
 *
 * The widgets hold each song back by the station's stream delay (Rotavox › Listeners › Widget),
 * which is set for Free. The dock plays the stream, not the widgets, so they're handed its
 * <audio>: its late starts and stalls then count too. Plus gets its own delay: the server hands
 * a new listener the last 64 KB, which is 8 seconds of Free but under 3 of Plus.
 */
import { onPlayerState, type PlayerStateDetail } from '@clubfm/player';
import { station } from '../config/station';

interface Follows extends HTMLElement {
  follow?(audio: HTMLAudioElement | null, options?: { delaySeconds?: number }): void;
}

/** What the dock last said; on arrival, before it has said anything, its own attributes do. */
let last: Partial<PlayerStateDetail> = {};

function follow(): void {
  // One element is enough: every widget for the station shares its feed.
  const widget = document.querySelector<Follows>('rotavox-now-playing');
  const dock = document.querySelector<HTMLElement>('player-dock');
  if (!widget || !dock) return;
  // Playing another CLUBFM station, the dock says nothing about this one's stream.
  const ours = (last.station ?? dock.dataset.stationCode ?? station.code) === station.code;
  const feed = station.stream.feeds.find((f) => f.id === (last.feed ?? dock.dataset.feed));
  // A widget script from before 1.9.0 has no follow().
  widget.follow?.(ours ? dock.querySelector('audio') : null, ours ? { delaySeconds: feed?.delaySeconds } : {});
}

onPlayerState((detail) => {
  last = detail;
  follow();
});
document.addEventListener('astro:page-load', () => {
  void customElements.whenDefined('rotavox-now-playing').then(follow);
});
