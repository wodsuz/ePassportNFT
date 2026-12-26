interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  INDEXNOW_KEY?: string;
}

const MAX_REPORT_LENGTH = 4000;

/** Runs before the static pages: only https, and a place for policy reports. */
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

    return env.ASSETS.fetch(request);
  },
};

export default worker;
