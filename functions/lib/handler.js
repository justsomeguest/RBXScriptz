import { isAcceptedRequest } from "./detect.js";
import { renderScriptPage } from "./scriptpage.js";
import { buildStub } from "./stub.js";

async function serveScript(request, scriptData) {
  if (isAcceptedRequest(request)) {
    const stub = buildStub(scriptData.upstreamUrl);
    return new Response(stub, {
      status: 200,
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "cache-control": "no-store",
      },
    });
  }

  const html = renderScriptPage(scriptData, request.url);
  return new Response(html, {
    status: 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

export { serveScript };