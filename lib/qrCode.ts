// QR codes of one kind: version 4 (33 by 33 squares) with error correction M,
// which stays readable when up to 15% is damaged. Enough for a short address.
const SIZE = 33;
const BLOCKS = 2;
const BLOCK_DATA = 32;
const BLOCK_CORRECTION = 18;
const MAX_BYTES = 62;

/** Multiplies two numbers in the field that QR codes calculate in. */
const multiply = (a: number, b: number) => {
  let result = 0;
  for (let bit = 7; bit >= 0; bit--) {
    result = (result << 1) ^ ((result >> 7) * 0x11d);
    if ((b >> bit) & 1) result ^= a;
  }
  return result;
};

/** Reed-Solomon bytes with which a reader repairs damaged data. */
export const correction = (data: number[], count: number) => {
  let divisor = [1];
  for (let i = 0, root = 1; i < count; i++, root = multiply(root, 2)) {
    const longer = [...divisor, 0];
    divisor.forEach((value, j) => (longer[j + 1] ^= multiply(value, root)));
    divisor = longer;
  }
  const rest = [...data, ...new Array(count).fill(0)];
  for (let i = 0; i < data.length; i++) {
    const factor = rest[i];
    divisor.forEach((value, j) => (rest[i + j] ^= multiply(value, factor)));
  }
  return rest.slice(data.length);
};

/** The text as bytes, filled up and mixed the way a reader expects them. */
const codewords = (text: string) => {
  const bytes = Array.from(new TextEncoder().encode(text));
  if (bytes.length > MAX_BYTES) {
    throw new Error(`Too long for this QR code: ${text}`);
  }
  // 4 bits for the kind of data, 8 for the length, the text and 4 empty bits.
  const nibbles = [4, bytes.length >> 4, bytes.length & 15];
  for (const byte of bytes) nibbles.push(byte >> 4, byte & 15);
  nibbles.push(0);
  const data: number[] = [];
  for (let i = 0; i < nibbles.length; i += 2) {
    data.push((nibbles[i] << 4) | nibbles[i + 1]);
  }
  for (let fill = 0xec; data.length < BLOCKS * BLOCK_DATA; fill ^= 0xec ^ 0x11) {
    data.push(fill);
  }

  const blocks = [data.slice(0, BLOCK_DATA), data.slice(BLOCK_DATA)];
  const repairs = blocks.map((block) => correction(block, BLOCK_CORRECTION));
  return [blocks, repairs].flatMap((parts) =>
    parts[0].flatMap((_, i) => parts.map((part) => part[i]))
  );
};

const masks = [
  (x: number, y: number) => (x + y) % 2 === 0,
  (x: number, y: number) => y % 2 === 0,
  (x: number, y: number) => x % 3 === 0,
  (x: number, y: number) => (x + y) % 3 === 0,
  (x: number, y: number) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
  (x: number, y: number) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x: number, y: number) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
  (x: number, y: number) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
];

/** Bits that tell a reader the error correction (M) and the mask. */
export const formatBits = (mask: number) => {
  let rest = mask;
  for (let i = 0; i < 10; i++) rest = (rest << 1) ^ ((rest >> 9) * 0x537);
  return ((mask << 10) | rest) ^ 0x5412;
};

const draw = (words: number[], mask: number) => {
  const grid: (boolean | undefined)[][] = Array.from({ length: SIZE }, () =>
    new Array(SIZE).fill(undefined)
  );
  const set = (x: number, y: number, dark: boolean) => {
    if (x >= 0 && y >= 0 && x < SIZE && y < SIZE) grid[y][x] = dark;
  };
  /** Squares inside each other, with their middle at x and y. */
  const target = (x: number, y: number, radius: number, light: number[]) => {
    for (let dy = -radius; dy <= radius; dy++) {
      for (let dx = -radius; dx <= radius; dx++) {
        const ring = Math.max(Math.abs(dx), Math.abs(dy));
        set(x + dx, y + dy, !light.includes(ring));
      }
    }
  };

  for (let i = 0; i < SIZE; i++) {
    set(6, i, i % 2 === 0);
    set(i, 6, i % 2 === 0);
  }
  for (const [x, y] of [[3, 3], [SIZE - 4, 3], [3, SIZE - 4]]) {
    target(x, y, 4, [2, 4]);
  }
  target(SIZE - 7, SIZE - 7, 2, [1]);

  const format = formatBits(mask);
  for (let i = 0; i < 15; i++) {
    const dark = ((format >> i) & 1) === 1;
    if (i < 8) {
      set(8, i < 6 ? i : i + 1, dark);
      set(SIZE - 1 - i, 8, dark);
    } else {
      set(i === 8 ? 7 : 14 - i, 8, dark);
      set(8, SIZE - 15 + i, dark);
    }
  }
  set(8, SIZE - 8, true);

  // The data runs up and down in columns of two, from the right.
  let bit = 0;
  for (let right = SIZE - 1; right > 0; right -= 2) {
    if (right === 6) right--;
    const up = ((right + 1) & 2) === 0;
    for (let step = 0; step < SIZE; step++) {
      const y = up ? SIZE - 1 - step : step;
      for (const x of [right, right - 1]) {
        if (grid[y][x] !== undefined) continue;
        const dark = ((words[bit >> 3] ?? 0) >> (7 - (bit & 7))) & 1;
        grid[y][x] = (dark === 1) !== masks[mask](x, y);
        bit++;
      }
    }
  }
  return grid as boolean[][];
};

/** Points for patterns that are hard to scan, as the standard counts them. */
const penalty = (grid: boolean[][]) => {
  const lines = [grid, grid.map((_, x) => grid.map((row) => row[x]))].flatMap(
    (rows) => rows.map((row) => row.map(Number).join(""))
  );
  let points = 0;
  for (const line of lines) {
    for (const [run] of line.matchAll(/0{5,}|1{5,}/g)) points += run.length - 2;
    points += 40 * [...line.matchAll(/(?=10111010000|00001011101)/g)].length;
  }
  let dark = 0;
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (grid[y][x]) dark++;
      const same =
        grid[y][x] === grid[y][x + 1] &&
        grid[y][x] === grid[y + 1]?.[x] &&
        grid[y][x] === grid[y + 1]?.[x + 1];
      if (same) points += 3;
    }
  }
  return points + 10 * Math.floor(Math.abs((dark * 100) / SIZE ** 2 - 50) / 5);
};

/** Rows of squares for a QR code with this text; true is a dark square. */
export const qrCode = (text: string) => {
  const words = codewords(text);
  return masks
    .map((_, mask) => draw(words, mask))
    .map((grid) => ({ grid, points: penalty(grid) }))
    .reduce((best, next) => (next.points < best.points ? next : best)).grid;
};
