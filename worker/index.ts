/** Cloudflare Worker entry point for the vinext-starter template. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import handler from "vinext/server/app-router-entry";
import { handleEnquiry } from "../server/enquiries.js";
import { handleReviews } from "../server/reviews.js";
import { getTreatmentAliasResponse } from "../src/treatmentAliases.js";
import { getCanonicalHostRedirect } from "../src/canonicalRedirect.js";

interface Env {
  ASSETS: Fetcher;
  RESEND_API_KEY?: string;
  RESEND_FROM?: string;
  DB: D1Database;
  IMAGES: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

// Image security config. SVG sources with .svg extension auto-skip the
// optimization endpoint on the client side (served directly, no proxy).
// To route SVGs through the optimizer (with security headers), set
// dangerouslyAllowSVG: true in next.config.js and uncomment below:
// const imageConfig: ImageConfig = { dangerouslyAllowSVG: true };

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const hostRedirect = getCanonicalHostRedirect(request);
    if (hostRedirect) return hostRedirect;
    const url = new URL(request.url);
    if (url.pathname === "/api/enquiries") return handleEnquiry(request, { env });
    if (url.pathname === "/api/reviews") return handleReviews(request, {cache:caches.default,waitUntil:promise=>ctx.waitUntil(promise)});
    const redirect = getTreatmentAliasResponse(request);
    if (redirect) return redirect;

    if (url.pathname === "/_vinext/image") {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      return handleImageOptimization(request, {
        fetchAsset: (path) => env.ASSETS.fetch(new Request(new URL(path, request.url))),
        transformImage: async (body, { width, format, quality }) => {
          const result = await env.IMAGES.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        },
      }, allowedWidths);
    }

    const response = await handler.fetch(request, env, ctx);
    if (
      request.method === "GET" &&
      response.ok &&
      response.headers.get("content-type")?.includes("text/html")
    ) {
      const headers = new Headers(response.headers);
      headers.set("Cache-Control", "no-cache, max-age=0, must-revalidate");
      return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
    }
    return response;
  },
};

export default worker;
