import { getEnv } from "@/lib/leads";

/*
 * GET /api/files/<uuid>/<name> — files attached to requests, stored in R2.
 * The key starts with a random UUID, so a link is only known to whoever got the
 * notification e-mail or opened the deal in the CRM.
 */
export async function GET(
  _req: Request,
  { params }: RouteContext<"/api/files/[...key]">,
) {
  const { key } = await params;
  if (!/^[0-9a-f-]{36}$/.test(key[0] ?? "") || key.length !== 2)
    return new Response("Not found", { status: 404 });
  const env = await getEnv();
  const obj = await env.UPLOADS?.get(key.join("/"));
  if (!obj) return new Response("Not found", { status: 404 });
  const name = key[1].replace(/[^\w.-]+/g, "_") || "file";
  return new Response(obj.body, {
    headers: {
      "Content-Type":
        obj.httpMetadata?.contentType || "application/octet-stream",
      "Content-Disposition": `attachment; filename="${name}"`,
      // Uploaded files are never run or shown as a page of this site.
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "sandbox; default-src 'none'",
      "X-Robots-Tag": "noindex",
      "Cache-Control": "private, no-store",
    },
  });
}
