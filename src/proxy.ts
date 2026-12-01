import createMiddleware from "next-intl/middleware";
import { NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const handle = createMiddleware(routing);

/*
 * First visit: the site opens in Estonian, whatever the browser language is.
 * After a visitor picks a language, next-intl remembers it in the NEXT_LOCALE cookie
 * and the start page opens in that language next time.
 * (The browser's Accept-Language is ignored on purpose — decided 01.12.)
 */
export default function proxy(req: NextRequest) {
  const headers = new Headers(req.headers);
  headers.delete("accept-language");
  return handle(new NextRequest(req, { headers }));
}

export const config = {
  // Everything except API routes, Next.js internals and files with an extension
  matcher: "/((?!api|keystatic|_next|_vercel|.*\\..*).*)",
};
