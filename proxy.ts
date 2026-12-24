import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Skip API routes, Next.js internals, the generated apple icon (its URL has no
  // extension) and files with an extension (public assets).
  matcher: "/((?!api|_next|apple-icon|.*\\..*).*)",
};
