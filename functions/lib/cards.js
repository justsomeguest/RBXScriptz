import { creators } from "./creators.js";
import { escapeHtml } from "./markdown.js";

function typeClass(type) {
  const t = type.toLowerCase();
  if (t === "free") return "free";
  if (t === "key system") return "key";
  return "paid";
}

function plainText(md, max) {
  return md.replace(/[#*_`]/g, "").replace(/\s+/g, " ").trim().slice(0, max);
}

const ARROW_ICON = `<svg class="card-arrow" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;

const THUMB_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`;

export const VERIFIED_ICON = `<svg class="verified-badge" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-label="Verified"><path d="M12 2l2.4 1.8 3-.3 1 2.8 2.6 1.5-1 2.8 1 2.8-2.6 1.5-1 2.8-3-.3L12 22l-2.4-1.8-3 .3-1-2.8L3 16.2l1-2.8-1-2.8 2.6-1.5 1-2.8 3 .3L12 2zm-1.2 13.4l5.3-5.3-1.4-1.4-3.9 3.9-1.9-1.9-1.4 1.4 3.3 3.3z"/></svg>`;

export function avatarInner(name, pfp) {
  return pfp
    ? `<img src="${escapeHtml(pfp)}" alt="" loading="lazy" onerror="this.style.display='none';this.parentElement.textContent='${escapeHtml(name[0].toUpperCase())}'">`
    : escapeHtml(name[0].toUpperCase());
}

export function scriptCard(s) {
  const creator = creators[s.creator];
  const creatorName = creator ? creator.username : s.creator;
  const imageHtml = s.imageUrl
    ? `<div class="script-card-img"><img src="${escapeHtml(s.imageUrl)}" alt="" loading="lazy"></div>`
    : `<div class="script-card-img fallback">${THUMB_ICON}</div>`;

  return `<a class="script-card" href="/scripts/${escapeHtml(s.slug)}">
    ${imageHtml}
    <div class="script-card-title">${escapeHtml(s.title)}</div>
    <p class="script-card-desc">${escapeHtml(plainText(s.description, 92))}</p>
    <div class="script-card-meta">
      <span class="tag ${typeClass(s.type)}">${escapeHtml(s.type)}</span>
      <span class="script-card-compat">${escapeHtml(s.compatibility)}</span>
    </div>
    <div class="script-card-author">
      <span class="avatar">${avatarInner(creatorName, creator ? creator.pfp : null)}</span>
      <span class="avatar-name">${escapeHtml(creatorName)}</span>
      ${creator ? VERIFIED_ICON : ""}
      ${ARROW_ICON}
    </div>
  </a>`;
}

export function creatorCard(c) {
  return `<a class="author-card" href="/u/${escapeHtml(c.slug)}">
    <span class="avatar-lg">${avatarInner(c.username, c.pfp)}</span>
    <div class="author-card-info">
      <div class="author-card-name">${escapeHtml(c.username)} ${VERIFIED_ICON}</div>
      ${c.bio ? `<div class="author-card-bio">${escapeHtml(plainText(c.bio, 70))}</div>` : ""}
    </div>
    ${ARROW_ICON}
  </a>`;
}
