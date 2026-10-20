import { renderNotFound } from "./lib/layout.js";

export async function onRequest(context) {
  const url = new URL(context.request.url);

  // File-like paths (images, favicons, ...) belong to the static asset store.
  if (/\.[a-z0-9]{1,6}$/i.test(url.pathname)) {
    return context.env.ASSETS.fetch(context.request);
  }

  // Everything else that didn't match a real route gets our styled 404.
  return new Response(renderNotFound(), {
    status: 404,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}
