import { shell } from "./lib/layout.js";
import { scripts } from "./lib/scripts.js";
import { creators } from "./lib/creators.js";
import { escapeHtml } from "./lib/markdown.js";

export async function onRequestGet() {
  const recentScripts = Object.values(scripts).slice(0, 6);

  const cards = recentScripts.map((s) => {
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
  <div style="margin-bottom:40px;padding-bottom:32px;border-bottom:1px solid var(--border);">
    <h1 style="margin-bottom:8px;">A safer place for Roblox scripts.</h1>
    <p style="color:var(--text2);font-size:14px;max-width:520px;">
      Discover community-created scripts from verified creators in a cleaner, more trusted environment.
    </p>

    <div style="margin-top:18px;padding:14px 16px;border:1px solid var(--border);border-radius:10px;background:var(--surface);">
      <div style="font-size:13px;font-weight:600;margin-bottom:4px;">
        Verified Creators
      </div>
      <div style="color:var(--text2);font-size:13px;line-height:1.5;">
        All creators on RBXScriptz are verified and manually reviewed to help ensure the community can safely use their published content.
      </div>
    </div>
  </div>

  <div class="page-header">
    <h2>Scripts</h2>
    <a href="/scripts" style="font-size:12px;color:var(--text3);transition:color 0.1s;" onmouseover="this.style.color='var(--text2)'" onmouseout="this.style.color='var(--text3)'">View all &rarr;</a>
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

  return new Response(shell("RBXScriptz", body, meta), {
    status: 200,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}