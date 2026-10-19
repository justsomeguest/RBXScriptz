import { creators } from "../lib/creators.js";
import { renderProfilePage } from "../lib/profile.js";
import { renderNotFound } from "../lib/layout.js";

export async function onRequestGet(context) {
  const username = context.params.username;
  const creator = creators[username];

  if (!creator) {
    return new Response(renderNotFound(), {
      status: 404,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }

  const html = renderProfilePage(creator);
  return new Response(html, {
    status: 200,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}
