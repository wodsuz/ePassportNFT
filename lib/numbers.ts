import { discordUrl } from "./site.ts";

/** Address on this site where the Worker gives the live numbers. */
export const numbersPath = "/numbers";

const inviteCode = new URL(discordUrl).pathname.split("/").pop();

/** Discord tells everyone how many members the server of an invitation has. */
export const discordCountUrl = `https://discord.com/api/v10/invites/${inviteCode}?with_counts=true`;

const wholeNumber = (value: unknown) =>
  typeof value === "number" && Number.isInteger(value) && value > 0
    ? value
    : null;

/** Number of members in an answer of Discord, or nothing when it is not there. */
export const readDiscordCount = (answer: any) =>
  wholeNumber(answer?.approximate_member_count);

/** Number of members in an answer of our own Worker. */
export const readMembers = (answer: any) => wholeNumber(answer?.members);
