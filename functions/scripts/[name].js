import { serveScript } from "../lib/handler.js";
import { scripts } from "../lib/scripts.js";
import { renderNotFound } from "../lib/layout.js";

export async function onRequestGet(context) {
  const name = context.params.name;
  const scriptData = scripts[name];

  if (!scriptData) {
    return new Response(renderNotFound(), {
      status: 404,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }

  return serveScript(context.request, scriptData);
}
