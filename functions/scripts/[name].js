import { serveScript } from "../lib/handler.js";
import { scripts } from "../lib/scripts.js";

export async function onRequestGet(context) {
  const name = context.params.name;
  const scriptData = scripts[name];

  if (!scriptData) {
    return new Response("Not found", { status: 404 });
  }

  return serveScript(context.request, scriptData);
}