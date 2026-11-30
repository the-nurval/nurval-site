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
  return new Response(obj.body, {
    headers: {
      "Content-Type":
        obj.httpMetadata?.contentType || "application/octet-stream",
      "Content-Disposition": `attachment; filename="${key[1]}"`,
      "X-Robots-Tag": "noindex",
      "Cache-Control": "private, no-store",
    },
  });
}
