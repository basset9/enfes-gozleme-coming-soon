import manifest from "@/assets/media/manifest.json";
import video from "@/assets/media/story-video.mp4.asset.json";

type Media = { src: string; srcSet?: string; width?: number; height?: number };
const photos: Record<string, Media> = manifest;

// The photos live in src/assets/photos so the build gives each one a hashed name under
// /assets/. The host caches /assets/ files for a year, so a returning visitor's browser
// shows them at once instead of asking the server again for every photo.
const files = import.meta.glob("../assets/photos/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;
const hashed: Record<string, string> = {};
for (const [path, url] of Object.entries(files)) {
  hashed[`/images/photos/${path.split("/").pop()}`] = url;
}
const toHashed = (s: string) => s.replace(/\/images\/photos\/[^\s,]+/g, (p) => hashed[p] ?? p);

export function photoMedia(slot: string): Media {
  const m = photos[slot];
  if (!m) return { src: `/images/${slot}` };
  const out: Media = { ...m, src: toHashed(m.src) };
  if (m.srcSet) out.srcSet = toHashed(m.srcSet);
  return out;
}

export const storyVideo = video.url;
