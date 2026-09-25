import { shell } from "./lib/layout.js";
import { scripts } from "./lib/scripts.js";
import { creators } from "./lib/creators.js";
import { escapeHtml } from "./lib/markdown.js";

export async function onRequestGet() {
  const cards = Object.values(scripts).map((s) => {
    const creator = creators[s.creator];
    const typeClass = s.type.toLowerCase() === "free" ? "free" : "paid";
    const creatorName = creator ? creator.username : s.creator;
    const creatorPfp = creator ? creator.pfp : null;
    const avatarInner = creatorPfp
      ? `<img src="${escapeHtml(creatorPfp)}" alt="" onerror="this.style.display='none';this.parentElement.textContent='${escapeHtml(creatorName[0].toUpperCase())}'">` 
      : escapeHtml(creatorName[0].toUpperCase());

    const imageHtml = s.imageUrl
      ? `<div class="script-card-img"><img src="${escapeHtml(s.imageUrl)}" alt=""></div>`
      : "";

    return `<a class="script-card" href="/scripts/${escapeHtml(s.slug)}">
      ${imageHtml}
      <div class="script-card-title">${escapeHtml(s.title)}</div>
      <div class="script-card-meta">
        <span class="tag ${typeClass}">${escapeHtml(s.type)}</span>
        <span class="script-card-compat">${escapeHtml(s.compatibility)}</span>
      </div>
      <div class="script-card-author">
        <span class="avatar">${avatarInner}</span>
        <span class="avatar-name">${escapeHtml(creatorName)}</span>
      </div>
    </a>`;
  }).join("");

  const body = `
<div class="page">
  <div class="page-header">
    <div>
      <h1>Scripts</h1>
      <div style="color:var(--text2);font-size:13px;margin-top:4px;">${Object.keys(scripts).length} scripts</div>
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
  };

  return new Response(shell("Scripts", body, meta), {
    status: 200,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}