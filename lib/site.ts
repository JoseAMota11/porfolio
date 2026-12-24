const PRODUCTION_URL = "https://josemota.vercel.app";

export const siteUrl = new URL(
  (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.NODE_ENV === "production" ? PRODUCTION_URL : "http://localhost:3000")
  ).replace(/\/+$/, ""),
);
