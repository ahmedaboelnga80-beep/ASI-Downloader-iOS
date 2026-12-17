export const config = {
  runtime: "edge",
};

export default async function handler(req) {
  const { searchParams } = new URL(req.url);
  const targetUrl = (searchParams.get("url") || "").trim();
  const rawName = (searchParams.get("name") || "ASI_Video.mp4").trim();

  if (!targetUrl.startsWith("http://") && !targetUrl.startsWith("https://")) {
    return new Response("Invalid url", { status: 400 });
  }

  // Sanitize filename to safe ASCII + UTF-8 fallback for iOS Safari Content-Disposition
  const cleanName = rawName.replace(/[\\/:*?"<>|\r\n]+/g, "_").slice(0, 90) || "ASI_Video.mp4";
  const asciiName = cleanName.replace(/[^\x20-\x7E]+/g, "_").replace(/["\\]/g, "") || "ASI_Video.mp4";
  const utf8Name = encodeURIComponent(cleanName);

  try {
    const upstreamHeaders = new Headers({
      "User-Agent":
        "Mozilla/5.0 (iPhone; CPU iPhone OS 17_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.6 Mobile/15E148 Safari/604.1",
      Accept: "*/*",
    });

    const host = new URL(targetUrl).hostname.toLowerCase();
    if (host.includes("tiktok")) {
      upstreamHeaders.set("Referer", "https://www.tiktok.com/");
    } else if (host.includes("instagram") || host.includes("cdninstagram")) {
      upstreamHeaders.set("Referer", "https://www.instagram.com/");
    } else if (host.includes("fbcdn") || host.includes("facebook")) {
      upstreamHeaders.set("Referer", "https://www.facebook.com/");
    }

    const upstream = await fetch(targetUrl, {
      method: "GET",
      headers: upstreamHeaders,
      redirect: "follow",
    });

    if (!upstream.ok && upstream.status !== 206) {
      return new Response(`Upstream error ${upstream.status}`, { status: 502 });
    }

    const headers = new Headers();
    headers.set("Content-Type", "application/octet-stream");
    headers.set(
      "Content-Disposition",
      `attachment; filename="${asciiName}"; filename*=UTF-8''${utf8Name}`
    );
    headers.set("Access-Control-Allow-Origin", "*");
    headers.set("Cache-Control", "no-store");

    const len = upstream.headers.get("content-length");
    if (len) headers.set("Content-Length", len);

    return new Response(upstream.body, {
      status: 200,
      headers,
    });
  } catch (err) {
    return new Response(`Proxy stream error: ${err?.message || err}`, { status: 502 });
  }
}
