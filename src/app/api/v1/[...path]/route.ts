function resolveApiOrigin(): string {
  const raw =
    process.env.FUNDED_API_URL ??
    process.env.NEXT_PUBLIC_API_URL ??
    "http://localhost:8000";
  // Tolerate pasted quotes, trailing slashes, or a trailing /api/v1.
  return raw
    .trim()
    .replace(/^["']|["']$/g, "")
    .replace(/\/+$/, "")
    .replace(/\/api\/v1$/i, "")
    .replace(/\/+$/, "");
}

const API_ORIGIN = resolveApiOrigin();

async function proxyRequest(
  request: Request,
  context: { params: Promise<{ path: string[] }> }
): Promise<Response> {
  const { path } = await context.params;
  const targetUrl = new URL(request.url);
  const upstreamUrl = `${API_ORIGIN}/api/v1/${path.join("/")}${targetUrl.search}`;

  const headers = new Headers();
  const contentType = request.headers.get("content-type");
  if (contentType) headers.set("content-type", contentType);
  const accept = request.headers.get("accept");
  if (accept) headers.set("accept", accept);
  const authorization = request.headers.get("authorization");
  if (authorization) headers.set("authorization", authorization);

  let body: string | undefined;
  if (request.method !== "GET" && request.method !== "HEAD") {
    body = await request.text();
  }

  try {
    const upstream = await fetch(upstreamUrl, {
      method: request.method,
      headers,
      body: body || undefined,
      cache: "no-store",
    });

    const responseHeaders = new Headers();
    const upstreamContentType = upstream.headers.get("content-type");
    if (upstreamContentType) {
      responseHeaders.set("content-type", upstreamContentType);
    }

    const responseBody =
      upstream.status === 204 ? null : await upstream.text();

    return new Response(responseBody, {
      status: upstream.status,
      headers: responseHeaders,
    });
  } catch (error) {
    console.error("[api-proxy] Unable to reach Funded API", {
      origin: API_ORIGIN,
      upstreamUrl,
      error: error instanceof Error ? error.message : String(error),
      cause:
        error instanceof Error && "cause" in error
          ? String((error as Error & { cause?: unknown }).cause)
          : undefined,
    });
    return Response.json(
      { detail: "Unable to reach the Funded API. Please try again shortly." },
      { status: 502 }
    );
  }
}

export async function GET(
  request: Request,
  context: { params: Promise<{ path: string[] }> }
) {
  return proxyRequest(request, context);
}

export async function POST(
  request: Request,
  context: { params: Promise<{ path: string[] }> }
) {
  return proxyRequest(request, context);
}
