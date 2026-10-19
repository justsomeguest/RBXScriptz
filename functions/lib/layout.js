import { escapeHtml } from "./markdown.js";

function shell(title, bodyHtml, meta = {}) {
  const ogTitle = meta.title || `${title} – RBXScriptz`;
  const ogDescription = meta.description || "Discover community-created scripts from verified creators in a cleaner, more trusted environment.";
  const ogImage = meta.image || "https://rbxscriptz.pages.dev/icon.png";
  const ogUrl = meta.url || "https://rbxscriptz.pages.dev/";
  const ogType = meta.type || "website";
  const active = meta.active || "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#0a0a0c">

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
    --bg: #0a0a0c;
    --bg2: #121216;
    --bg3: #1a1a20;
    --bg4: #232329;
    --border: #212127;
    --border2: #2e2e37;
    --accent: #0473FC;
    --accent-bright: #3d8ffd;
    --accent-dim: rgba(4,115,252,0.08);
    --accent-border: rgba(4,115,252,0.25);
    --text: #f1f1f3;
    --text2: #a3a3ad;
    --text3: #63636e;
    --green: #4ade80;
    --orange: #fb923c;
    --violet: #a78bfa;
    --mono: "SF Mono", "JetBrains Mono", Consolas, "Cascadia Code", Menlo, monospace;
    --sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif;
    --radius: 8px;
    --radius-lg: 12px;
    --shadow-card: 0 12px 32px -16px rgba(0,0,0,0.7);
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  html { -webkit-text-size-adjust: 100%; }

  body {
    background:
      radial-gradient(900px 420px at 50% -140px, rgba(4,115,252,0.13), transparent 70%),
      var(--bg);
    color: var(--text);
    font-family: var(--sans);
    font-size: 14px;
    line-height: 1.6;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    -webkit-font-smoothing: antialiased;
  }

  ::selection { background: rgba(4,115,252,0.35); color: #fff; }

  a { color: inherit; text-decoration: none; }

  a:focus-visible, button:focus-visible {
    outline: 2px solid var(--accent-bright);
    outline-offset: 2px;
    border-radius: 4px;
  }

  /* ── Nav ── */
  .site-nav {
    border-bottom: 1px solid var(--border);
    background: rgba(10,10,12,0.72);
    backdrop-filter: blur(14px) saturate(160%);
    -webkit-backdrop-filter: blur(14px) saturate(160%);
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .nav-inner {
    max-width: 1100px;
    margin: 0 auto;
    padding: 0 20px;
    height: 56px;
    display: flex;
    align-items: center;
    gap: 28px;
  }

  .nav-brand {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    padding: 4px 8px;
    margin-left: -8px;
    border-radius: var(--radius);
    transition: background 0.15s, box-shadow 0.15s;
  }

  .nav-brand img { height: 24px; display: block; }

  .nav-brand:hover {
    background: var(--bg3);
    box-shadow: 0 0 0 1px var(--border2);
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 4px;
    flex: 1;
  }

  .nav-links a {
    font-size: 13px;
    font-weight: 500;
    color: var(--text2);
    padding: 6px 12px;
    border-radius: var(--radius);
    transition: color 0.12s, background 0.12s;
  }

  .nav-links a:hover { color: var(--text); background: var(--bg3); }

  .nav-links a.active {
    color: var(--text);
    background: var(--accent-dim);
    box-shadow: inset 0 0 0 1px var(--accent-border);
  }

  /* ── Layout containers ── */
  .site-main { flex: 1; }

  .page {
    max-width: 1100px;
    margin: 0 auto;
    padding: 40px 20px 0;
  }

  .page-sm {
    max-width: 740px;
    margin: 0 auto;
    padding: 32px 20px 0;
  }

  h1 { font-size: 24px; font-weight: 700; letter-spacing: -0.03em; line-height: 1.2; }
  h2 { font-size: 15px; font-weight: 600; letter-spacing: -0.01em; }

  .grad {
    background: linear-gradient(92deg, var(--accent-bright) 0%, #7db4ff 55%, #a5c9ff 100%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  /* ── Hero ── */
  .hero {
    position: relative;
    padding: 34px 0 44px;
    margin-bottom: 36px;
    border-bottom: 1px solid var(--border);
  }

  .hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--accent-bright);
    background: var(--accent-dim);
    border: 1px solid var(--accent-border);
    border-radius: 100px;
    padding: 4px 12px;
    margin-bottom: 18px;
  }

  .hero h1 {
    font-size: clamp(27px, 5vw, 40px);
    letter-spacing: -0.035em;
    line-height: 1.1;
    margin-bottom: 14px;
    max-width: 620px;
  }

  .hero p {
    color: var(--text2);
    font-size: 15px;
    max-width: 520px;
    margin-bottom: 24px;
  }

  .hero-actions { display: flex; gap: 10px; flex-wrap: wrap; }

  .stat-chips {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-top: 26px;
  }

  .stat-chip {
    display: inline-flex;
    align-items: baseline;
    gap: 6px;
    font-size: 12px;
    color: var(--text3);
    background: var(--bg2);
    border: 1px solid var(--border);
    border-radius: 100px;
    padding: 5px 13px;
  }

  .stat-chip strong { color: var(--text); font-size: 13px; font-weight: 600; }

  /* ── Buttons ── */
  .btn {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-family: var(--sans);
    font-size: 13px;
    font-weight: 600;
    padding: 9px 18px;
    border-radius: var(--radius);
    border: 1px solid transparent;
    cursor: pointer;
    transition: background 0.12s, border-color 0.12s, box-shadow 0.12s, transform 0.12s;
  }

  .btn:active { transform: translateY(1px); }

  .btn-primary {
    color: #fff;
    background: linear-gradient(180deg, var(--accent-bright), var(--accent));
    box-shadow: 0 8px 22px -10px rgba(4,115,252,0.75);
  }

  .btn-primary:hover {
    box-shadow: 0 10px 28px -8px rgba(4,115,252,0.9);
    background: linear-gradient(180deg, #4d9aff, var(--accent-bright));
  }

  .btn-ghost {
    color: var(--text2);
    background: var(--bg2);
    border-color: var(--border2);
  }

  .btn-ghost:hover { color: var(--text); border-color: var(--text3); background: var(--bg3); }

  /* ── Tags ── */
  .tag {
    display: inline-flex;
    align-items: center;
    font-size: 11px;
    font-weight: 600;
    padding: 2px 9px;
    border-radius: 100px;
    border: 1px solid var(--border2);
    color: var(--text2);
    background: var(--bg3);
    line-height: 1.7;
    white-space: nowrap;
  }

  .tag.free  { color: var(--green);  border-color: rgba(74,222,128,0.22);  background: rgba(74,222,128,0.07);  }
  .tag.paid  { color: var(--orange); border-color: rgba(251,146,60,0.22);  background: rgba(251,146,60,0.07);  }
  .tag.key   { color: var(--violet); border-color: rgba(167,139,250,0.25); background: rgba(167,139,250,0.08); }

  /* ── Divider ── */
  .divider { border: none; border-top: 1px solid var(--border); margin: 0; }

  /* ── Section head ── */
  .section-label {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.11em;
    text-transform: uppercase;
    color: var(--text3);
    margin-bottom: 12px;
  }

  .section-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 16px;
  }

  .section-head h2 { font-size: 17px; letter-spacing: -0.02em; }

  .view-all {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 12.5px;
    font-weight: 500;
    color: var(--text3);
    padding: 5px 10px;
    border-radius: var(--radius);
    transition: color 0.12s, background 0.12s;
  }

  .view-all:hover { color: var(--text); background: var(--bg3); }

  /* ── Page header ── */
  .page-header { margin-bottom: 24px; }

  .page-header h1 { margin-bottom: 6px; }

  .page-header-sub {
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--text2);
    font-size: 13px;
  }

  .count-pill {
    display: inline-flex;
    align-items: center;
    font-size: 11px;
    font-weight: 600;
    color: var(--text2);
    background: var(--bg2);
    border: 1px solid var(--border);
    border-radius: 100px;
    padding: 2px 9px;
  }

  /* ── Back link ── */
  .back-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 12.5px;
    font-weight: 500;
    color: var(--text3);
    padding: 5px 10px 5px 6px;
    margin-bottom: 22px;
    margin-left: -6px;
    border-radius: var(--radius);
    transition: color 0.12s, background 0.12s;
  }

  .back-link:hover { color: var(--text); background: var(--bg3); }

  /* ── Script grid ── */
  .script-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(258px, 1fr));
    gap: 14px;
  }

  .script-card {
    position: relative;
    min-width: 0;
    background: linear-gradient(180deg, var(--bg2), #101014);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 14px;
    display: flex;
    flex-direction: column;
    gap: 9px;
    transition: transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, background 0.16s ease;
  }

  .script-card:hover {
    transform: translateY(-3px);
    border-color: var(--border2);
    box-shadow: var(--shadow-card), 0 0 0 1px rgba(4,115,252,0.14);
    background: linear-gradient(180deg, var(--bg3), #131318);
  }

  .script-card-img {
    width: 100%;
    aspect-ratio: 16 / 9;
    border-radius: var(--radius);
    background: var(--bg4);
    border: 1px solid var(--border);
    overflow: hidden;
  }

  .script-card-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.3s ease;
  }

  .script-card:hover .script-card-img img { transform: scale(1.045); }

  .script-card-img.fallback {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--text3);
    background:
      radial-gradient(120px 70px at 50% 0%, rgba(4,115,252,0.16), transparent 75%),
      var(--bg3);
  }

  .script-card-title {
    font-size: 14px;
    font-weight: 600;
    color: var(--text);
    line-height: 1.3;
    letter-spacing: -0.01em;
  }

  .script-card-desc {
    font-size: 12.5px;
    color: var(--text2);
    line-height: 1.5;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .script-card-meta { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }

  .script-card-compat { font-size: 11.5px; color: var(--text3); }

  .script-card-author {
    margin-top: auto;
    display: flex;
    align-items: center;
    gap: 7px;
    padding-top: 12px;
    border-top: 1px solid var(--border);
  }

  .card-arrow {
    margin-left: auto;
    color: var(--text3);
    opacity: 0;
    transform: translateX(-4px);
    transition: opacity 0.16s ease, transform 0.16s ease, color 0.16s ease;
  }

  .script-card:hover .card-arrow,
  .author-card:hover .card-arrow { opacity: 1; transform: translateX(0); color: var(--accent-bright); }

  /* ── Avatars ── */
  .avatar {
    width: 21px;
    height: 21px;
    border-radius: 50%;
    background: var(--bg4);
    border: 1px solid var(--border2);
    overflow: hidden;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 9px;
    font-weight: 700;
    color: var(--text2);
  }

  .avatar img { width: 100%; height: 100%; object-fit: cover; }

  .avatar-lg {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: var(--bg4);
    border: 1px solid var(--border2);
    box-shadow: 0 0 0 4px var(--bg2), 0 0 0 5px var(--border);
    overflow: hidden;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    font-weight: 700;
    color: var(--text2);
  }

  .avatar-lg img { width: 100%; height: 100%; object-fit: cover; }

  .avatar-name { font-size: 12px; color: var(--text2); }

  .verified-badge { color: var(--accent-bright); flex-shrink: 0; }

  /* ── Code block ── */
  .code-block {
    background: #0b0b0e;
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    overflow: hidden;
  }

  .code-block-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 7px 8px 7px 14px;
    border-bottom: 1px solid var(--border);
    background: var(--bg2);
  }

  .code-block-label { display: flex; align-items: center; gap: 10px; }

  .code-dots { display: flex; gap: 6px; }
  .code-dots span { width: 9px; height: 9px; border-radius: 50%; background: var(--border2); }

  .code-lang {
    font-family: var(--mono);
    font-size: 11px;
    color: var(--text3);
    letter-spacing: 0.03em;
  }

  .copy-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    font-weight: 500;
    color: var(--text2);
    background: var(--bg3);
    border: 1px solid var(--border2);
    border-radius: var(--radius);
    padding: 5px 11px;
    cursor: pointer;
    font-family: var(--sans);
    transition: color 0.12s, border-color 0.12s, background 0.12s;
  }

  .copy-btn:hover { color: var(--text); border-color: var(--text3); background: var(--bg4); }
  .copy-btn.ok    { color: var(--green); border-color: rgba(74,222,128,0.4); background: rgba(74,222,128,0.07); }

  /* ── Code area ── */
  .code-scroll, .loader-box {
    padding: 16px 16px;
    max-height: 400px;
    overflow: auto;
    scrollbar-width: thin;
    scrollbar-color: var(--border2) transparent;
  }

  .code-scroll::-webkit-scrollbar, .loader-box::-webkit-scrollbar { height: 9px; width: 9px; }
  .code-scroll::-webkit-scrollbar-thumb, .loader-box::-webkit-scrollbar-thumb {
    background: var(--border2);
    border-radius: 100px;
  }
  .code-scroll::-webkit-scrollbar-thumb:hover, .loader-box::-webkit-scrollbar-thumb:hover { background: var(--text3); }

  .code-scroll code, .loader-box {
    font-family: var(--mono);
    font-size: 12.5px;
    line-height: 1.7;
    color: #c9d1d9;
    white-space: pre;
    display: block;
    tab-size: 4;
  }

  .tok-keyword { color: #c084fc; }
  .tok-function { color: #60a5fa; }
  .tok-string  { color: #86efac; }
  .tok-number  { color: #f9a8d4; }
  .tok-comment { color: #565661; font-style: italic; }
  .tok-builtin { color: #fbbf24; }

  /* ── Prose ── */
  .prose p { margin-bottom: 10px; color: var(--text2); font-size: 13.5px; }
  .prose p:last-child { margin-bottom: 0; }
  .prose strong { color: var(--text); font-weight: 600; }
  .prose em { font-style: italic; }
  .prose u { text-decoration: underline; text-decoration-color: var(--border2); text-underline-offset: 3px; }
  .prose ul, .prose ol { padding-left: 20px; margin-bottom: 10px; color: var(--text2); font-size: 13.5px; }
  .prose li { margin-bottom: 4px; }
  .prose li::marker { color: var(--text3); }
  .prose br { display: none; }

  /* ── Info row ── */
  .info-row { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }

  /* ── Social links ── */
  .social-link {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-size: 12.5px;
    font-weight: 500;
    color: var(--text2);
    background: var(--bg2);
    border: 1px solid var(--border2);
    border-radius: var(--radius);
    padding: 6px 13px;
    transition: color 0.12s, border-color 0.12s, background 0.12s, transform 0.12s;
  }

  a.social-link:hover { color: var(--text); border-color: var(--accent-border); background: var(--accent-dim); transform: translateY(-1px); }
  span.social-link { cursor: default; }

  /* ── Author grid ── */
  .author-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 14px;
  }

  .author-card {
    position: relative;
    min-width: 0;
    background: linear-gradient(180deg, var(--bg2), #101014);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 18px;
    display: flex;
    align-items: center;
    gap: 15px;
    transition: transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
  }

  .author-card:hover {
    transform: translateY(-3px);
    border-color: var(--border2);
    box-shadow: var(--shadow-card), 0 0 0 1px rgba(4,115,252,0.14);
  }

  .author-card-info { min-width: 0; }
  .author-card-name { font-size: 13.5px; font-weight: 600; display: flex; align-items: center; gap: 5px; }
  .author-card-bio {
    font-size: 12px;
    color: var(--text2);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-top: 2px;
  }

  /* ── Profile header ── */
  .profile-card {
    position: relative;
    background: linear-gradient(180deg, var(--bg2), #101014);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 22px;
    margin-bottom: 26px;
    overflow: hidden;
  }

  .profile-card::before {
    content: "";
    position: absolute;
    inset: 0 0 auto 0;
    height: 74px;
    background: radial-gradient(420px 120px at 50% -40px, rgba(4,115,252,0.22), transparent 75%);
    pointer-events: none;
  }

  .profile-head { position: relative; display: flex; align-items: center; gap: 18px; flex-wrap: wrap; }
  .profile-name { display: flex; align-items: center; gap: 7px; font-size: 21px; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 4px; }
  .profile-bio { max-width: 480px; }

  /* ── Protected notice ── */
  .protected-notice {
    display: flex;
    align-items: center;
    gap: 14px;
    background: var(--accent-dim);
    border: 1px solid var(--accent-border);
    border-radius: var(--radius-lg);
    padding: 16px 18px;
  }

  .protected-notice-icon {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    background: var(--bg3);
    border: 1px solid var(--border2);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    color: var(--accent-bright);
  }

  /* ── 404 / empty state ── */
  .empty-state {
    text-align: center;
    padding: 80px 20px;
    color: var(--text2);
  }

  .empty-state h1 { margin-bottom: 10px; }
  .empty-state p { margin-bottom: 20px; }

  /* ── Footer ── */
  .site-footer {
    border-top: 1px solid var(--border);
    margin-top: 80px;
    padding: 26px 20px;
  }

  .footer-inner {
    max-width: 1100px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
    flex-wrap: wrap;
    font-size: 12.5px;
    color: var(--text3);
  }

  .footer-brand { font-weight: 700; color: var(--text2); letter-spacing: -0.02em; }
  .footer-brand .brand-accent { color: var(--accent); }
  .footer-sep { width: 3px; height: 3px; border-radius: 50%; background: var(--border2); }

  .footer-inner a { transition: color 0.12s; }
  .footer-inner a:hover { color: var(--text); }

  /* ── Responsive ── */
  @media (max-width: 600px) {
    .nav-inner { gap: 14px; }
    .nav-links a { padding: 6px 9px; }
    .page { padding-top: 28px; }
    .hero { padding: 20px 0 34px; }
    .script-grid { grid-template-columns: 1fr; }
    .author-grid { grid-template-columns: 1fr; }
    h1 { font-size: 21px; }
    .profile-head { gap: 14px; }
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      transition-duration: 0.01ms !important;
      animation-duration: 0.01ms !important;
    }
    .script-card:hover, .author-card:hover, a.social-link:hover { transform: none; }
  }
</style>
</head>
<body>
<nav class="site-nav">
  <div class="nav-inner">
    <a class="nav-brand" href="/" aria-label="RBXScriptz home"><img src="/logo.png" alt="RBXScriptz"></a>
    <div class="nav-links">
      <a href="/scripts"${active === "scripts" ? ` class="active" aria-current="page"` : ""}>Scripts</a>
      <a href="/creators"${active === "creators" ? ` class="active" aria-current="page"` : ""}>Creators</a>
    </div>
  </div>
</nav>
<main class="site-main">${bodyHtml}</main>
<footer class="site-footer">
  <div class="footer-inner">
    <span class="footer-brand">RB<span class="brand-accent">X</span>Scriptz</span>
    <span class="footer-sep"></span>
    <a href="/scripts">Scripts</a>
    <a href="/creators">Creators</a>
    <span class="footer-sep"></span>
    <span>rbxscriptz.pages.dev</span>
  </div>
</footer>
</body>
</html>`;
}

function renderNotFound() {
  const body = `
<div class="page-sm">
  <div class="empty-state">
    <h1 style="font-size:44px;" class="grad">404</h1>
    <p>We couldn't find that page. It may have been moved or never existed.</p>
    <a class="btn btn-primary" href="/">Back to home</a>
  </div>
</div>`;

  return shell("Not found", body, { title: "Not found", type: "website" });
}

export { shell, renderNotFound };
