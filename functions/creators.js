import { shell } from "./lib/layout.js";
import { creators } from "./lib/creators.js";
import { escapeHtml } from "./lib/markdown.js";

export async function onRequestGet() {
  const cards = Object.values(creators).map((c) => {
    const avatarInner = c.pfp
      ? `<img src="${escapeHtml(c.pfp)}" alt="" onerror="this.style.display='none';this.parentElement.textContent='${escapeHtml(c.username[0].toUpperCase())}'">` 
      : escapeHtml(c.username[0].toUpperCase());

    return `<a class="author-card" href="/u/${escapeHtml(c.slug)}">
      <span class="avatar-lg" style="width:44px;height:44px;font-size:16px;">${avatarInner}</span>
      <div class="author-card-info">
        <div class="author-card-name">${escapeHtml(c.username)}</div>
        ${c.bio ? `<div class="author-card-bio">${escapeHtml(c.bio)}</div>` : ""}
      </div>
    </a>`;
  }).join("");

  const body = `
<div class="page">
  <div class="page-header">
    <div>
      <h1>Creators</h1>
      <div style="color:var(--text2);font-size:13px;margin-top:4px;">${Object.keys(creators).length} creators</div>
    </div>
  </div>
  <div class="author-grid">${cards}</div>
</div>`;

  const meta = {
    title: "Creators – RBXScriptz",
    description: "Meet verified script creators on RBXScriptz.",
    image: "https://rbxscriptz.pages.dev/logo.png",
    url: "https://rbxscriptz.pages.dev/creators",
    type: "website",
  };

  return new Response(shell("Creators", body, meta), {
    status: 200,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}