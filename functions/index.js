import { shell } from "./lib/layout.js";
import { scripts } from "./lib/scripts.js";
import { creators } from "./lib/creators.js";
import { scriptCard } from "./lib/cards.js";

export async function onRequestGet() {
  const recentScripts = Object.values(scripts).slice(0, 6);
  const cards = recentScripts.map(scriptCard).join("");

  const body = `
<div class="page">
  <section class="hero">
    <span class="hero-badge">✦ Verified creators only</span>
    <h1>A safer place for <span class="grad">Roblox scripts</span>.</h1>
    <p>Discover community-created scripts from verified creators in a cleaner, more trusted environment. Every creator is manually reviewed before publishing.</p>
    <div class="hero-actions">
      <a class="btn btn-primary" href="/scripts">
        Browse scripts
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
      <a class="btn btn-ghost" href="/creators">Meet the creators</a>
    </div>
    <div class="stat-chips">
      <span class="stat-chip"><strong>${Object.keys(scripts).length}</strong> scripts</span>
      <span class="stat-chip"><strong>${Object.keys(creators).length}</strong> verified creators</span>
    </div>
  </section>

  <div class="section-head">
    <h2>Recently added</h2>
    <a class="view-all" href="/scripts">View all
      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </a>
  </div>

  <div class="script-grid">${cards}</div>
</div>`;

  const meta = {
    title: "RBXScriptz – A safer place for Roblox scripts",
    description: "Discover community-created scripts from verified creators in a cleaner, more trusted environment.",
    image: "https://rbxscriptz.pages.dev/logo.png",
    url: "https://rbxscriptz.pages.dev/",
    type: "website",
  };

  return new Response(shell("Home", body, meta), {
    status: 200,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}
