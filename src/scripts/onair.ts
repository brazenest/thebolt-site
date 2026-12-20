/**
 * THE BOLT — /log's now-playing strip ([data-np-line], "Title — Artist"), driven by THE BOLT's
 * now-playing feed. The dock owns the <audio> and shares the same feed, so the page polls once.
 */
import { boltFeed } from './feed';
import type { BoltSnapshot } from '../lib/nowplaying/types';

const IDLE_LINE = 'Rock radio — The BOLT';

function render({ nowPlaying: np }: BoltSnapshot): void {
  const line = document.querySelector<HTMLElement>('[data-np-line]');
  if (line) line.textContent = np ? `${np.title} — ${np.artist}` : IDLE_LINE;
}

// A view-transition swap ships a fresh placeholder, but the feed usually already knows the
// answer: repaint at once from the cached snapshot instead of waiting for the next poll.
document.addEventListener('astro:page-load', () => {
  const cached = boltFeed.latest();
  if (cached) render(cached as BoltSnapshot);
});

// Subscribe once; the feed replays the latest immediately and on every poll.
boltFeed.subscribe((s) => render(s as BoltSnapshot));
boltFeed.start();
