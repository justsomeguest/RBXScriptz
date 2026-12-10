import { isAcceptedRequest } from "./detect.js";

const SITE_HOSTNAME = "rbxscriptz.pages.dev";

function buildLoader(scriptData) {
    const template = scriptData.loader || "loadstring(game:HttpGet(%URL%))()";
    const url = scriptData.upstreamUrl;

    return template
        .replace(/"%URL%"/g, `"${url}"`)
        .replace(/'%URL%'/g, `"${url}"`)
        .replace(/%URL%/g, `"${url}"`);
}

async function fetchSource(request, context, upstream) {
    const url = new URL(upstream);

    if (url.hostname === SITE_HOSTNAME) {
        // Our own script: served from the static assets deployed with this site.
        const assetUrl = new URL(url.pathname, request.url).toString();
        return context.env.ASSETS.fetch(assetUrl);
    }

    // Someone else's script: fetch it here so the browser sees the source too.
    return fetch(upstream, {
        headers: { "User-Agent": "RBXScriptz-Pages/1.0" },
    });
}

async function serveScript(context, scriptData) {
    const request = context.request;

    if (isAcceptedRequest(request)) {
        // Roblox/executor: one clear loader line pointing at the source.
        const loader = `${buildLoader(scriptData)}\n`;
        return new Response(loader, {
            status: 200,
            headers: {
                "content-type": "text/plain; charset=utf-8",
                "cache-control": "no-store",
            },
        });
    }

    // Browser: the unobfuscated source code itself.
    let upstream;
    try {
        upstream = await fetchSource(request, context, scriptData.upstreamUrl);
    } catch {
        return new Response("Unable to retrieve the source right now.\n", {
            status: 502,
            headers: { "content-type": "text/plain; charset=utf-8" },
        });
    }

    if (!upstream.ok) {
        return new Response("Unable to retrieve the source right now.\n", {
            status: 502,
            headers: { "content-type": "text/plain; charset=utf-8" },
        });
    }

    const source = await upstream.text();
    return new Response(source, {
        status: 200,
        headers: {
            "content-type": "text/plain; charset=utf-8",
            "cache-control": "public, max-age=300",
            "x-content-type-options": "nosniff",
        },
    });
}

export { serveScript };
