import "./LIB/error-capture";

import { consumeLastCapturedError } from "./LIB/error-capture";
import { renderErrorPage } from "./LIB/error-page";
import handler, { createServerEntry } from "@tanstack/react-start/server-entry";

async function normalizeCatastrophicSsrResponse(
  response: Response,
): Promise<Response> {
  if (response.status < 500) return response;

  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();

  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(
    consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`),
  );

  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as {
      unhandled?: unknown;
      message?: unknown;
    };

    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

function applyFreshPageHeaders(
  request: Request,
  response: Response,
): Response {
  const contentType = response.headers.get("content-type") ?? "";
  const path = new URL(request.url).pathname;
  const isPage = contentType.includes("text/html");
  const isApi = path.startsWith("/API/");

  if (!isPage && !isApi) return response;

  const headers = new Headers(response.headers);

  headers.set("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
  headers.set("Pragma", "no-cache");
  headers.set("Expires", "0");

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default createServerEntry({
  async fetch(request, opts) {
    try {
      const response = await handler.fetch(request, opts);
      const normalized = await normalizeCatastrophicSsrResponse(response);

      return applyFreshPageHeaders(request, normalized);
    } catch (error) {
      console.error(error);

      return new Response(renderErrorPage(), {
        status: 500,
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      });
    }
  },
});
