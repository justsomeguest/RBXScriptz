import { shell } from "./layout.js";
import { renderMarkdown, escapeHtml } from "./markdown.js";
import { scripts } from "./scripts.js";
import { scriptCard, avatarInner, VERIFIED_ICON } from "./cards.js";

function renderProfilePage(creator) {
  const creatorScripts = Object.values(scripts).filter((s) => s.creator === creator.slug);

  const socialsHtml = [];
  if (creator.socials.youtube) {
    socialsHtml.push(`<a class="social-link" href="${escapeHtml(creator.socials.youtube)}" target="_blank" rel="noopener">
      <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-2.75 12.65 12.65 0 0 0-8.45 0A4.83 4.83 0 0 1 3.6 6.69C2.18 8.45 2 12 2 12s.18 3.55 1.6 5.31a4.83 4.83 0 0 1 3.77 2.75 12.65 12.65 0 0 0 8.45 0 4.83 4.83 0 0 1 3.77-2.75C21.82 15.55 22 12 22 12s-.18-3.55-1.41-5.31zM10 15.5v-7l6 3.5-6 3.5z"/></svg>
      YouTube
    </a>`);
  }
  if (creator.socials.discordServer) {
    socialsHtml.push(`<a class="social-link" href="${escapeHtml(creator.socials.discordServer)}" target="_blank" rel="noopener">
      <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>
      Server
    </a>`);
  }
  if (creator.socials.discordProfile) {
    socialsHtml.push(`<a class="social-link" href="${escapeHtml(creator.socials.discordProfile)}" target="_blank" rel="noopener">
      <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>
      Profile
    </a>`);
  }

  const scriptCards = creatorScripts.length
    ? creatorScripts.map(scriptCard).join("")
    : "";

  const body = `
<div class="page-sm">
  <a class="back-link" href="/creators">
    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
    Creators
  </a>

  <div class="profile-card">
    <div class="profile-head">
      <span class="avatar-lg">${avatarInner(creator.username, creator.pfp)}</span>
      <div>
        <div class="profile-name">${escapeHtml(creator.username)} ${VERIFIED_ICON}</div>
        ${creator.bio ? `<div class="profile-bio prose">${renderMarkdown(creator.bio)}</div>` : ""}
      </div>
    </div>
    ${socialsHtml.length ? `<div class="info-row" style="margin-top:20px;">${socialsHtml.join("")}</div>` : ""}
  </div>

  <div class="section-head">
    <h2>Scripts</h2>
    <span class="count-pill">${creatorScripts.length} published</span>
  </div>
  ${creatorScripts.length
    ? `<div class="script-grid">${scriptCards}</div>`
    : `<div class="empty-state" style="padding:40px 20px;"><p>No scripts yet.</p></div>`}
</div>`;

  const meta = {
    title: creator.username,
    description: creator.bio ? creator.bio.replace(/[#*\`_]/g, "").slice(0, 160) : `Check out ${creator.username}'s scripts on RBXScriptz.`,
    image: creator.pfp || "https://rbxscriptz.pages.dev/icon.png",
    url: `https://rbxscriptz.pages.dev/u/${creator.slug}`,
    type: "profile",
    active: "creators",
  };

  return shell(escapeHtml(creator.username), body, meta);
}

export { renderProfilePage };
