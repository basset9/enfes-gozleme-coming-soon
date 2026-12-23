import manifest from "@/assets/media/manifest.json";
import video from "@/assets/media/story-video.mp4.asset.json";

type Media = { src: string; srcSet?: string; width?: number; height?: number };
const photos: Record<string, Media> = manifest;

export function photoMedia(slot: string): Media {
  return photos[slot] ?? { src: `/images/${slot}` };
}

export const storyVideo = video.url;