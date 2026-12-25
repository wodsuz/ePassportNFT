import { useEffect, useState, type RefObject } from "react";

/** Whether an element is on the screen, so work can stop when it is not. */
export const useInView = (ref: RefObject<Element>) => {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver((entries) =>
      setInView(entries[entries.length - 1].isIntersecting)
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);

  return inView;
};
