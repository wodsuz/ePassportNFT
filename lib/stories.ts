export type Story = {
  /** Exactly what the person said or wrote, in their own language. */
  quote: string;
  language: string;
  /** The name they agreed to show. */
  name: string;
  /** Public post or review where everyone can check the quote. */
  source: `https://${string}`;
  /** Day the person agreed to be shown here, as year-month-day. */
  permission: string;
};

/**
 * Real stories of real people. The part of the home page that shows them stays
 * hidden while this list is empty. Never add one without permission.
 */
export const stories: Story[] = [];
