import type { Language } from "./language.ts";

export type ProductVideo = {
  /** MP4 file in public/assets, for example "/assets/product.mp4". */
  src: string;
  /** Still picture shown before the video starts. */
  poster: string;
  /** Length in seconds. Keep it under a minute. */
  seconds: number;
  /** WebVTT file with captions for each language. */
  captions: Record<Language, string>;
};

/**
 * A real recording of the product. The part of the home page that shows it
 * stays hidden until the files are in public/assets and named here.
 */
export const productVideo: ProductVideo | null = null;
