import { creators } from "../lib/creators.js";
import { renderProfilePage } from "../lib/profile.js";

export async function onRequestGet(context) {
  const username = context.params.username;
  const creator = creators[username];

  if (!creator) {
    return new Response("Not found", { status: 404 });
  }

  const html = renderProfilePage(creator);
  return new Response(html, {
    status: 200,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}