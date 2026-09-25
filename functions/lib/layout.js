import { escapeHtml } from "./markdown.js";

function shell(title, bodyHtml, meta = {}) {
  const ogTitle = meta.title || `${title} – RBXScriptz`;
  const ogDescription = meta.description || "Discover community-created scripts from verified creators in a cleaner, more trusted environment.";
  const ogImage = meta.image || "https://rbxscriptz.pages.dev/icon.png";
  const ogUrl = meta.url || "https://rbxscriptz.pages.dev/";
  const ogType = meta.type || "website";

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<meta property="og:title" content="${escapeHtml(ogTitle)}">
<meta property="og:description" content="${escapeHtml(ogDescription)}">
<meta property="og:image" content="${escapeHtml(ogImage)}">
<meta property="og:url" content="${escapeHtml(ogUrl)}">
<meta property="og:type" content="${escapeHtml(ogType)}">
<meta property="og:site_name" content="RBXScriptz">

<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escapeHtml(ogTitle)}">
<meta name="twitter:description" content="${escapeHtml(ogDescription)}">
<meta name="twitter:image" content="${escapeHtml(ogImage)}">

<link rel="icon" type="image/x-icon" href="/favicon.ico">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">
<link rel="apple-touch-icon" sizes="180x180" href="/favicon-180x180.png">
<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png">

<title>${title} – RBXScriptz</title>
<style>
  :root {
    --bg: #0c0c0c;
    --bg2: #141414;
    --bg3: #1c1c1c;
    --bg4: #222;
    --border: #252525;
    --border2: #303030;
    --accent: #0473FC;
    --accent-dim: rgba(4,115,252,0.08);
    --accent-border: rgba(4,115,252,0.22);
    --text: #ededed;
    --text2: #999;
    --text3: #555;
    --green: #4ade80;
    --orange: #fb923c;
    --mono: "SF Mono", Consolas, "Cascadia Code", Menlo, monospace;
    --sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    --radius: 7px;
    --radius-lg: 10px;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--sans);
    font-size: 14px;
    line-height: 1.6;
    min-height: 100vh;
  }

  a { color: inherit; text-decoration: none; }

  /* ── Nav ── */
  nav {
    border-bottom: 1px solid var(--border);
    background: rgba(12,12,12,0.92);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .nav-inner {
    max-width: 1100px;
    margin: 0 auto;
    padding: 0 20px;
    height: 50px;
    display: flex;
    align-items: center;
    gap: 28px;
  }

  .nav-brand {
    font-size: 14px;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--text);
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: 1px;
  }

  .nav-brand .brand-accent { color: var(--accent); }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 2px;
    flex: 1;
  }

  .nav-links a {
    font-size: 13px;
    color: var(--text2);
    padding: 5px 10px;
    border-radius: var(--radius);
    transition: color 0.1s, background 0.1s;
  }

  .nav-links a:hover {
    color: var(--text);
    background: var(--bg3);
  }

  /* ── Layout containers ── */
  .page {
    max-width: 1100px;
    margin: 0 auto;
    padding: 36px 20px;
  }

  .page-sm {
    max-width: 720px;
    margin: 0 auto;
    padding: 36px 20px;
  }

  h1 { font-size: 21px; font-weight: 700; letter-spacing: -0.025em; line-height: 1.2; }
  h2 { font-size: 15px; font-weight: 600; letter-spacing: -0.01em; }

  /* ── Tags ── */
  .tag {
    display: inline-flex;
    align-items: center;
    font-size: 11px;
    font-weight: 500;
    padding: 2px 8px;
    border-radius: 100px;
    border: 1px solid var(--border2);
    color: var(--text3);
    background: var(--bg3);
    line-height: 1.7;
  }

  .tag.free  { color: var(--green);  border-color: rgba(74,222,128,0.2);  background: rgba(74,222,128,0.05);  }
  .tag.paid  { color: var(--orange); border-color: rgba(251,146,60,0.2);  background: rgba(251,146,60,0.05);  }

  /* ── Divider ── */
  .divider {
    border: none;
    border-top: 1px solid var(--border);
    margin: 0;
  }

  /* ── Script grid ── */
  .script-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
    gap: 1px;
    background: var(--border);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    overflow: hidden;
  }

  .script-card {
    background: var(--bg2);
    padding: 16px 18px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    transition: background 0.12s;
    cursor: pointer;
  }

  .script-card-img {
    width: 100%;
    height: 120px;
    border-radius: var(--radius);
    background: var(--bg4);
    border: 1px solid var(--border);
    overflow: hidden;
    margin-bottom: 4px;
  }

  .script-card-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .script-card:hover { background: var(--bg3); }

  .script-card-title {
    font-size: 13px;
    font-weight: 600;
    color: var(--text);
    line-height: 1.3;
  }

  .script-card-meta {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .script-card-compat {
    font-size: 11px;
    color: var(--text3);
  }

  .script-card-author {
    margin-top: auto;
    display: flex;
    align-items: center;
    gap: 6px;
    padding-top: 12px;
    border-top: 1px solid var(--border);
  }

  /* ── Avatars ── */
  .avatar {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: var(--bg4);
    border: 1px solid var(--border2);
    overflow: hidden;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 9px;
    font-weight: 600;
    color: var(--text3);
  }

  .avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .avatar-lg {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: var(--bg4);
    border: 1px solid var(--border2);
    overflow: hidden;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    font-weight: 600;
    color: var(--text3);
  }

  .avatar-lg img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .avatar-name {
    font-size: 12px;
    color: var(--text2);
  }

  /* ── Section label ── */
  .section-label {
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--text3);
    margin-bottom: 12px;
  }

  /* ── Page header ── */
  .page-header {
    margin-bottom: 20px;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
  }

  /* ── Code block ── */
  .code-block {
    background: #0a0a0a;
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    overflow: hidden;
  }

  .code-block-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 14px;
    border-bottom: 1px solid var(--border);
    background: var(--bg2);
  }

  .code-lang {
    font-family: var(--mono);
    font-size: 11px;
    color: var(--text3);
  }

  /* ── Buttons ── */
  .copy-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 12px;
    color: var(--text2);
    background: var(--bg3);
    border: 1px solid var(--border2);
    border-radius: var(--radius);
    padding: 4px 10px;
    cursor: pointer;
    font-family: var(--sans);
    transition: color 0.1s, border-color 0.1s, background 0.1s;
  }

  .copy-btn:hover { color: var(--text); border-color: var(--text3); background: var(--bg4); }
  .copy-btn.ok    { color: var(--green); border-color: rgba(74,222,128,0.35); }

  /* ── Code scroll ── */
  .code-scroll {
    overflow-x: auto;
    padding: 16px 14px;
    max-height: 400px;
    overflow-y: auto;
  }

  .code-scroll code {
    font-family: var(--mono);
    font-size: 12.5px;
    line-height: 1.65;
    color: #c4c4c4;
    white-space: pre;
    display: block;
  }

  .tok-keyword { color: #c084fc; }
  .tok-function { color: #60a5fa; }
  .tok-string  { color: #86efac; }
  .tok-number  { color: #f9a8d4; }
  .tok-comment { color: #404040; font-style: italic; }
  .tok-builtin { color: #fbbf24; }

  /* ── Prose ── */
  .prose p { margin-bottom: 10px; color: var(--text2); font-size: 13px; }
  .prose p:last-child { margin-bottom: 0; }
  .prose strong { color: var(--text); font-weight: 600; }
  .prose em { font-style: italic; }
  .prose u { text-decoration: underline; }
  .prose ul, .prose ol { padding-left: 20px; margin-bottom: 10px; color: var(--text2); font-size: 13px; }
  .prose li { margin-bottom: 3px; }
  .prose br { display: none; }

  /* ── Info row ── */
  .info-row {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }

  /* ── Social links ── */
  .social-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: var(--text2);
    border: 1px solid var(--border2);
    border-radius: var(--radius);
    padding: 5px 12px;
    transition: color 0.1s, border-color 0.1s;
  }

  .social-link:hover { color: var(--text); border-color: var(--text3); }

  /* ── Author grid ── */
  .author-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
    gap: 1px;
    background: var(--border);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    overflow: hidden;
  }

  .author-card {
    background: var(--bg2);
    padding: 16px 18px;
    display: flex;
    align-items: center;
    gap: 14px;
    transition: background 0.12s;
    cursor: pointer;
  }

  .author-card:hover { background: var(--bg3); }

  .author-card-info { min-width: 0; }
  .author-card-name { font-size: 13px; font-weight: 600; margin-bottom: 2px; }
  .author-card-bio {
    font-size: 12px;
    color: var(--text2);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* ── Loader box ── */
  .loader-box {
    background: #0a0a0a;
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 14px 16px;
    font-family: var(--mono);
    font-size: 12.5px;
    color: #c4c4c4;
    overflow-x: auto;
    white-space: pre;
  }

  /* ── Protected notice ── */
  .protected-notice {
    display: flex;
    align-items: center;
    gap: 12px;
    background: var(--bg2);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 14px 16px;
  }

  .protected-notice-icon {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: var(--bg3);
    border: 1px solid var(--border2);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    color: var(--text3);
  }

  /* ── Footer ── */
  footer {
    border-top: 1px solid var(--border);
    margin-top: 80px;
    padding: 20px;
    text-align: center;
    font-size: 12px;
    color: var(--text3);
  }

  /* ── Responsive ── */
  @media (max-width: 600px) {
    .nav-inner { gap: 14px; }
    .nav-links a { padding: 5px 8px; }
    .script-grid { grid-template-columns: 1fr; }
    .author-grid { grid-template-columns: 1fr; }
    h1 { font-size: 18px; }
  }
</style>
</head>
<body>
<nav>
  <div class="nav-inner">
    <a class="nav-brand" href="/"><img src="/logo.png" alt="RBXScriptz" style="height:22px;"></a>
    <div class="nav-links">
      <a href="/scripts">Scripts</a>
      <a href="/creators">Creators</a>
    </div>
  </div>
</nav>
${bodyHtml}
<footer>RBXScriptz &mdash; rbxscriptz.pages.dev</footer>
</body>
</html>`;
}

export { shell };