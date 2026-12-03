const SITE_USERNAME = "shiguang";

async function sha256(value) {
  return new Uint8Array(
    await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)),
  );
}

function constantTimeEqual(left, right) {
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) {
    difference |= left[index] ^ right[index];
  }
  return difference === 0;
}

function unauthorizedResponse() {
  return new Response("需要密码才能访问拾光。", {
    status: 401,
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "text/plain; charset=utf-8",
      "WWW-Authenticate": 'Basic realm="CatchLight", charset="UTF-8"',
    },
  });
}

function cacheControlFor(pathname) {
  if (/\.(?:avif|gif|jpe?g|png|svg|webp)$/i.test(pathname)) {
    return "private, max-age=31536000, immutable";
  }
  if (/\.(?:css|js)$/i.test(pathname)) {
    return "private, max-age=86400";
  }
  return "private, no-cache";
}

export default {
  async fetch(request, env) {
    if (!env.SITE_PASSWORD) {
      return new Response("网站访问密码尚未配置。", {
        status: 503,
        headers: {
          "Cache-Control": "no-store",
          "Content-Type": "text/plain; charset=utf-8",
        },
      });
    }

    const authorization = request.headers.get("Authorization") || "";
    const username = SITE_USERNAME;
    const password = env.SITE_PASSWORD;
    const [providedDigest, expectedDigest] = await Promise.all([
      sha256(authorization),
      sha256(`Basic ${btoa(`${username}:${password}`)}`),
    ]);

    if (!constantTimeEqual(providedDigest, expectedDigest)) {
      return unauthorizedResponse();
    }

    const response = await env.ASSETS.fetch(request);
    const protectedResponse = new Response(response.body, response);
    protectedResponse.headers.set(
      "Cache-Control",
      cacheControlFor(new URL(request.url).pathname),
    );
    protectedResponse.headers.set("Vary", "Authorization");
    return protectedResponse;
  },
};
