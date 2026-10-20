import { shell } from "./layout.js";
import { renderMarkdown, escapeHtml } from "./markdown.js";
import { creators } from "./creators.js";
import { avatarInner, VERIFIED_ICON } from "./cards.js";

function renderScriptPage(scriptData, requestUrl) {
  const creator = creators[scriptData.creator];
  const template = scriptData.loader || 'loadstring(game:HttpGet(%URL%))()';
  const loaderCode = template
    .replace(/"%URL%"/g, `"${requestUrl}"`)
    .replace(/'%URL%'/g, `"${requestUrl}"`)
    .replace(/%URL%/g, `"${requestUrl}"`);
  const loaderEscaped = loaderCode.replace(/`/g, "\\`").replace(/\\/g, "\\\\");

  const creatorHtml = creator
    ? `<a href="/u/${creator.slug}" class="creator-link">
        <span class="avatar">${avatarInner(creator.username, creator.pfp)}</span>
        <span class="avatar-name">${escapeHtml(creator.username)}</span>
        ${VERIFIED_ICON}
      </a>`
    : `<span style="color:var(--text2);font-size:13px;">${escapeHtml(scriptData.creator)}</span>`;

  const typeClass = scriptData.type.toLowerCase() === "free"
    ? "free"
    : scriptData.type.toLowerCase() === "key system"
      ? "key"
      : "paid";
  const descHtml = renderMarkdown(scriptData.description);
  const imageHtml = scriptData.imageUrl
    ? `<div class="script-hero-img"><img src="${escapeHtml(scriptData.imageUrl)}" alt="${escapeHtml(scriptData.title)}"></div>`
    : "";

  const body = `
<div class="page-sm">
  <a class="back-link" href="/scripts">
    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
    Scripts
  </a>

  <div class="script-head">
    <h1>${escapeHtml(scriptData.title)}</h1>
    <div class="info-row" style="margin-top:10px;">
      <span class="tag ${typeClass}">${escapeHtml(scriptData.type)}</span>
      <span class="tag">${escapeHtml(scriptData.compatibility)}</span>
    </div>
    <div class="script-head-author">${creatorHtml}</div>
  </div>

  ${imageHtml}

  <section class="panel">
    <div class="section-label">Description</div>
    <div class="prose">${descHtml}</div>
  </section>

  <section class="panel">
    <div class="section-label">Loader</div>
    <div class="code-block">
      <div class="code-block-header">
        <div class="code-block-label">
          <div class="code-dots"><span></span><span></span><span></span></div>
          <span class="code-lang">lua</span>
        </div>
        <button class="copy-btn" id="loader-copy" type="button">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          Copy
        </button>
      </div>
      <div class="loader-box">${escapeHtml(loaderCode)}</div>
    </div>
  </section>

  <section class="panel" style="margin-bottom:0;">
    <div class="section-label">Source</div>
    <div class="protected-notice">
      <div class="protected-notice-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
      </div>
      <div>
        <div style="font-size:13px;font-weight:600;color:var(--text);margin-bottom:2px;">Source Protected</div>
        <div style="font-size:12.5px;color:var(--text2);">Script source is only served to executors. Use the loader above.</div>
      </div>
    </div>
  </section>
</div>

<style>
  .script-head { margin-bottom: 22px; }
  .script-head-author { margin-top: 14px; }
  .creator-link {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 4px 12px 4px 5px;
    border: 1px solid var(--border);
    border-radius: 100px;
    background: var(--bg2);
    transition: border-color 0.12s, background 0.12s;
  }
  .creator-link:hover { border-color: var(--accent-border); background: var(--accent-dim); }
  .script-hero-img {
    margin-bottom: 22px;
    border-radius: var(--radius-lg);
    overflow: hidden;
    border: 1px solid var(--border);
    background: var(--bg2);
  }
  .script-hero-img img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; display: block; }
  .panel { margin-bottom: 22px; }
</style>

<script>
  (function() {
    const btn = document.getElementById("loader-copy");
    if (!btn) return;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(\`${loaderEscaped}\`);
        btn.classList.add("ok");
        const prev = btn.innerHTML;
        btn.innerHTML = btn.innerHTML.replace("Copy", "Copied");
        setTimeout(() => { btn.classList.remove("ok"); btn.innerHTML = prev; }, 1500);
      } catch {}
    });
  })();
</script>`;

  const meta = {
    title: scriptData.title,
    description: scriptData.description.replace(/[#*\`_]/g, "").slice(0, 160),
    image: scriptData.imageUrl
      ? (scriptData.imageUrl.startsWith("/") ? `https://rbxscriptz.pages.dev${scriptData.imageUrl}` : scriptData.imageUrl)
      : "https://rbxscriptz.pages.dev/icon.png",
    url: requestUrl.split("?")[0],
    type: "article",
    active: "scripts",
  };

  return shell(escapeHtml(scriptData.title), body, meta);
}

export { renderScriptPage };
