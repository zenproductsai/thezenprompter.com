import { OG_SIZE, renderOg } from "@/lib/og";

export const alt = "Reel script timer: words to minutes, by Studioo";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOg("Free tool", "How long is my script?");
}
