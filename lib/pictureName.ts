/** File name of the sharing picture that belongs to an address. */
export const pictureName = (path: string) =>
  `${path === "/" ? "home" : path.slice(1).replaceAll("/", "-")}.png`;

export const picturePath = (path: string) => `/pictures/${pictureName(path)}`;
