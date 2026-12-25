const MAX_DEPTH = 4;
const ROTATE = 2;
const OFFSET = 8;
const SWIPE_DISTANCE = 40;

/** Position of a card in the stack: earlier cards left, later cards right. */
export const cardStyle = (index: number, active: number, count: number) => {
  const distance = index - active;
  const side = Math.min(Math.max(distance, -MAX_DEPTH), MAX_DEPTH);
  const depth = Math.abs(side);
  const shift = side * (OFFSET - depth * 0.75);
  return {
    transform: `translate3d(${shift}%, 0, ${-100 * depth}px) rotate(${
      side * ROTATE
    }deg)`,
    zIndex: count - Math.abs(distance),
  };
};

/** The card after this one; after the last card it starts again. */
export const nextCard = (active: number, count: number) =>
  (active + 1) % count;

/** Which way a drag of this many pixels moves the stack. */
export const swipeStep = (distance: number) => {
  if (Math.abs(distance) < SWIPE_DISTANCE) return 0;
  return distance < 0 ? 1 : -1;
};
