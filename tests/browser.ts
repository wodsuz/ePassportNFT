/** Minimal stand-in for the browser parts that the code in lib uses. */
export const fakeBrowser = (extra: Record<string, unknown> = {}) => {
  const items = new Map<string, string>();
  const scripts: { src?: string }[] = [];
  const window = {
    localStorage: {
      getItem: (key: string) => items.get(key) ?? null,
      setItem: (key: string, value: string) => items.set(key, value),
      removeItem: (key: string) => items.delete(key),
    },
    ...extra,
  };
  const document = {
    createElement: () => ({}),
    head: { appendChild: (script: { src?: string }) => scripts.push(script) },
  };
  Object.defineProperty(globalThis, "window", {
    value: window,
    configurable: true,
  });
  Object.defineProperty(globalThis, "document", {
    value: document,
    configurable: true,
  });
  return { window: window as any, items, scripts };
};
