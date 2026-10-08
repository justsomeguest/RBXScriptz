import { shell } from "./layout.js";
import { renderMarkdown, escapeHtml } from "./markdown.js";
import { creators } from "./creators.js";

function renderScriptPage(scriptData, requestUrl) {
  const creator = creators[scriptData.creator];
  const template = scriptData.loader || 'loadstring(game:HttpGet(%URL%))()';
  const loaderCode = template
    .replace(/"%URL%"/g, `"${requestUrl}"`)
    .replace(/'%URL%'/g, `"${requestUrl}"`)
    .replace(/%URL%/g, `"${requestUrl}"`);
  const loaderEscaped = loaderCode.replace(/`/g, "\\`").replace(/\\/g, "\\\\");

  const creatorHtml = creator
    ? `<a href="/u/${creator.slug}" style="display:inline-flex;align-items:center;gap:8px;color:var(--text2);font-size:13px;border-radius:4px;padding:2px 0;transition:color 0.1s;" onmouseover="this.style.color='var(--text)'" onmouseout="this.style.color='var(--text2)'">
        <span class="avatar"><img src="${escapeHtml(creator.pfp)}" alt="" onerror="this.style.display='none';this.parentElement.textContent='${escapeHtml(creator.username[0].toUpperCase())}'"></span>
        <span>${escapeHtml(creator.username)}</span>
      </a>`
    : `<span style="color:var(--text2);font-size:13px;">${escapeHtml(scriptData.creator)}</span>`;

  const typeClass = scriptData.type.toLowerCase() === "free"
  ? "free"
  : scriptData.type.toLowerCase() === "key system"
    ? "key"
    : "paid";
  const descHtml = renderMarkdown(scriptData.description);
  const imageHtml = scriptData.imageUrl
    ? `<div style="margin-bottom:24px;border-radius:var(--radius-lg);overflow:hidden;border:1px solid var(--border);max-height:300px;background:var(--bg2);"><img src="${escapeHtml(scriptData.imageUrl)}" alt="" style="width:100%;max-height:300px;object-fit:cover;display:block;"></div>`
    : "";

  const body = `
<div class="page-sm">
  <div style="margin-bottom:20px;">
    <a href="/scripts" style="display:inline-flex;align-items:center;gap:5px;font-size:12px;color:var(--text3);border-radius:4px;transition:color 0.1s;" onmouseover="this.style.color='var(--text2)'" onmouseout="this.style.color='var(--text3)'">
      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
      Scripts
    </a>
  </div>

  <div style="margin-bottom:24px;">
    <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap;">
      <div>
        <h1 style="margin-bottom:8px;">${escapeHtml(scriptData.title)}</h1>
        <div class="info-row">
          <span class="tag ${typeClass}">${escapeHtml(scriptData.type)}</span>
          <span class="tag">${escapeHtml(scriptData.compatibility)}</span>
        </div>
      </div>
    </div>
    <div style="margin-top:14px;">${creatorHtml}</div>
  </div>

  ${imageHtml}

  <hr class="divider" style="margin-bottom:24px;">

  <div style="margin-bottom:24px;">
    <div class="section-label">Description</div>
    <div class="prose">${descHtml}</div>
  </div>

  <hr class="divider" style="margin-bottom:24px;">

  <div style="margin-bottom:24px;">
    <div class="section-label">Loader</div>
    <div style="display:flex;gap:8px;align-items:stretch;">
      <div class="loader-box" style="flex:1;">${escapeHtml(loaderCode)}</div>
      <button class="copy-btn" id="loader-copy" type="button" style="flex-shrink:0;align-self:stretch;padding:0 14px;">
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
        Copy
      </button>
    </div>
  </div>

  <hr class="divider" style="margin-bottom:24px;">

  <div>
    <div class="section-label">Source</div>
    <div class="protected-notice">
      <div class="protected-notice-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
      </div>
      <div>
        <div style="font-size:13px;font-weight:500;color:var(--text);margin-bottom:2px;">Source Protected</div>
        <div style="font-size:12px;color:var(--text3);">Script source is only served to executors. Use the loader above.</div>
      </div>
    </div>
  </div>
</div>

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
    description: scriptData.description.replace(/[#*`_]/g, "").slice(0, 160),
    image: scriptData.imageUrl || "https://rbxscriptz.pages.dev/icon.png",
    url: requestUrl.split("?")[0],
    type: "article",
  };

  return shell(escapeHtml(scriptData.title), body, meta);
}

export { renderScriptPage };