import { shell } from "./lib/layout.js";
import { scripts } from "./lib/scripts.js";
import { scriptCard } from "./lib/cards.js";

export async function onRequestGet() {
  const cards = Object.values(scripts).map(scriptCard).join("");

  const body = `
<div class="page">
  <div class="page-header">
    <h1>Scripts</h1>
    <div class="page-header-sub">
      <span class="count-pill">${Object.keys(scripts).length} scripts</span>
      <span>Every script is hosted by a verified creator.</span>
    </div>
  </div>
  <div class="script-grid">${cards}</div>
</div>`;

  const meta = {
    title: "Scripts – RBXScriptz",
    description: "Browse all community-created Roblox scripts from verified creators.",
    image: "https://rbxscriptz.pages.dev/icon.png",
    url: "https://rbxscriptz.pages.dev/scripts",
    type: "website",
    active: "scripts",
  };

  return new Response(shell("Scripts", body, meta), {
    status: 200,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}
