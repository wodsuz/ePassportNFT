import React, { useRef } from "react";
import dynamic from "next/dynamic";
import useWindowSize from "react-use/lib/useWindowSize";

import { prefersReducedMotion } from "../../lib/motion";
import { useInView } from "../../lib/useInView";

const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

const ConfettiComponent = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const { width, height } = useWindowSize();

  return (
    <>
      <div
        ref={ref}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      />
      {inView && !prefersReducedMotion() && (
        <Confetti
          numberOfPieces={150}
          gravity={0.01}
          width={width}
          height={height / 1.15}
        />
      )}
    </>
  );
};

export default ConfettiComponent;
