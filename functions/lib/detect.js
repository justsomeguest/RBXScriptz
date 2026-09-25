const ROBLOX_UA_PATTERN = /roblox|wininet|winhttp/i;

const BROWSER_SIGNALS = [
  "sec-fetch-mode",
  "sec-fetch-dest",
  "sec-fetch-site",
  "sec-ch-ua",
  "sec-ch-ua-mobile",
  "sec-ch-ua-platform",
];

const FAKE_ROBLOX_HEADERS = [
  "roblox-place-id",
  "roblox-game-id",
  "roblox-session-id",
];

const NULL_UUIDS = [
  "00000000-0000-0000-0000-000000000000",
];

function isAcceptedRequest(request) {
  const headers = request.headers;
  const userAgent = headers.get("user-agent") || "";
  const acceptLanguage = headers.get("accept-language");
  const accept = headers.get("accept") || "";

  if (!ROBLOX_UA_PATTERN.test(userAgent)) return false;

  const hasBrowserSignal = BROWSER_SIGNALS.some((h) => headers.get(h) !== null);
  if (hasBrowserSignal) return false;

  if (acceptLanguage !== null) return false;

  if (accept.includes("text/html")) return false;

  for (const h of FAKE_ROBLOX_HEADERS) {
    const val = headers.get(h);
    if (val !== null) {
      if (h === "roblox-place-id" && (val === "0" || val.trim() === "0")) return false;
      if (h === "roblox-game-id" && NULL_UUIDS.includes(val.trim())) return false;
    }
  }

  return true;
}

export { isAcceptedRequest };