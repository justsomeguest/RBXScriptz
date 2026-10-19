import { shell } from "./lib/layout.js";
import { creators } from "./lib/creators.js";
import { creatorCard } from "./lib/cards.js";

export async function onRequestGet() {
  const cards = Object.values(creators).map(creatorCard).join("");

  const body = `
<div class="page">
  <div class="page-header">
    <h1>Creators</h1>
    <div class="page-header-sub">
      <span class="count-pill">${Object.keys(creators).length} creators</span>
      <span>Manually reviewed before they can publish.</span>
    </div>
  </div>
  <div class="author-grid">${cards}</div>
</div>`;

  const meta = {
    title: "Creators – RBXScriptz",
    description: "Meet verified script creators on RBXScriptz.",
    image: "https://rbxscriptz.pages.dev/icon.png",
    url: "https://rbxscriptz.pages.dev/creators",
    type: "website",
    active: "creators",
  };

  return new Response(shell("Creators", body, meta), {
    status: 200,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}
