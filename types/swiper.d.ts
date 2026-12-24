// Swiper 9 does not list its main typings in package.json "exports", so they
// are not found with moduleResolution "bundler", which Next.js requires.
declare module "swiper" {
  import type { SwiperModule } from "swiper/types";

  export const Autoplay: SwiperModule;
  export const EffectCards: SwiperModule;
  export const Navigation: SwiperModule;
  export const Pagination: SwiperModule;
}
