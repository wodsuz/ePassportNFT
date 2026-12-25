const pageLoaded = () =>
  new Promise<void>((resolve) => {
    if (document.readyState === "complete") resolve();
    else window.addEventListener("load", () => resolve(), { once: true });
  });

/** Loads the scroll animations after the page itself, so they never delay it. */
export const loadGsap = async () => {
  await pageLoaded();
  const [{ default: gsap }, { default: ScrollTrigger }] = await Promise.all([
    import("gsap"),
    import("gsap/dist/ScrollTrigger"),
  ]);
  gsap.registerPlugin(ScrollTrigger);
  return gsap;
};
