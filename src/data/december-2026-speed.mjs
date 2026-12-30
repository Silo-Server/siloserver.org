// Median server response times in milliseconds from three rounds of the same
// benchmark on two silo-server builds: a292b73f7e (30 November 2026) and
// dd6aa1468a (29 December 2026). Mock catalog, one machine, both builds at once.

export const speedGroups = [
  {
    viewer: "Typical viewer",
    rows: [
      { action: "Pick what you love", before: 297.3, after: 7.0 },
      { action: "Load settings", before: 39.3, after: 7.7 },
      { action: "Search for a title", before: 48.8, after: 10.7 },
      { action: "Movies and series by date added", before: 111.9, after: 28.9 },
      { action: "First 1,000 movies in a Jellyfin app", before: 568.9, after: 213.5 },
      { action: "Movies by title", before: 41.4, after: 21.6 },
      { action: "Home, all rows", before: 40.2, after: 40.1 },
      { action: "Stop playback", before: 32.5, after: 42.9 },
    ],
  },
  {
    viewer: "Viewer with a very long watch history",
    rows: [
      { action: "Watched titles in a Jellyfin app", before: 54573.1, after: 588.3 },
      { action: "Resume in a Jellyfin app", before: 184.2, after: 38.0 },
      { action: "Continue Watching", before: 479.4, after: 185.7 },
      { action: "Home, all rows", before: 470.5, after: 231.2 },
    ],
  },
];

const SCALE_MIN = 5;
const SCALE_MAX = 100_000;

export const speedTicks = [10, 100, 1_000, 10_000];

export function speedPosition(ms) {
  const span = Math.log10(SCALE_MAX) - Math.log10(SCALE_MIN);
  return ((Math.log10(ms) - Math.log10(SCALE_MIN)) / span) * 100;
}

export function formatMs(ms) {
  if (ms >= 1_000) return `${(ms / 1_000).toFixed(1)} s`;
  return `${Math.round(ms)} ms`;
}
