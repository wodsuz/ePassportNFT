/** Opens a ready post on X. X adds the picture from the page's link preview. */
export const shareOnXUrl = (text: string, url: string) =>
  `https://twitter.com/intent/tweet?${new URLSearchParams({ text, url })}`;
