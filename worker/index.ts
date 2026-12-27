import {
  discordCountUrl,
  numbersPath,
  readDiscordCount,
} from "../lib/numbers.ts";
import { printTarget } from "../lib/print.ts";

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  INDEXNOW_KEY?: string;
}

const MAX_REPORT_LENGTH = 4000;
const DISCORD_TIMEOUT = 5000;
const NUMBERS_SECONDS = 3600;

/** The number of members of our Discord. Without an answer there is none. */
const numbers = async () => {
  try {
    const response = await fetch(discordCountUrl, {
      signal: AbortSignal.timeout(DISCORD_TIMEOUT),
      // Cloudflare keeps the answer, so Discord is not asked for every visitor.
      cf: { cacheEverything: true, cacheTtl: NUMBERS_SECONDS },
    } as RequestInit);
    const members = response.ok
      ? readDiscordCount(await response.json())
      : null;
    if (members !== null) {
      return Response.json(
        { members },
        { headers: { "Cache-Control": `public, max-age=${NUMBERS_SECONDS}` } }
      );
    }
  } catch (error) {
    console.log("numbers", String(error));
  }
  return Response.json(
    { members: null },
    { headers: { "Cache-Control": "no-store" } }
  );
};

/**
 * Runs before the static pages: only https, a place for policy reports, the live
 * numbers and the addresses in our printed QR codes.
 */
const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const isLocal = url.hostname === "localhost" || url.hostname === "127.0.0.1";

    if (url.protocol === "http:" && !isLocal) {
      url.protocol = "https:";
      return new Response(null, {
        status: 301,
        headers: { Location: url.toString() },
      });
    }

    // Browsers post here what the Content-Security-Policy would have blocked.
    if (url.pathname === "/csp-report") {
      if (request.method !== "POST") {
        return new Response(null, { status: 405, headers: { Allow: "POST" } });
      }
      const report = await request.text();
      console.log("csp-report", report.slice(0, MAX_REPORT_LENGTH));
      return new Response(null, { status: 204 });
    }

    // Proves to IndexNow that the messages about changed pages come from us.
    if (env.INDEXNOW_KEY && url.pathname === `/${env.INDEXNOW_KEY}.txt`) {
      return new Response(env.INDEXNOW_KEY, {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    }

    if (url.pathname === numbersPath) return numbers();

    // Someone scanned a QR code. Only the name of the printed thing is noted.
    const printed = printTarget(url.pathname);
    if (printed) {
      console.log("print-visit", printed.name);
      return new Response(null, {
        status: 302,
        headers: { Location: printed.location, "Cache-Control": "no-store" },
      });
    }

    return env.ASSETS.fetch(request);
  },
};

export default worker;
