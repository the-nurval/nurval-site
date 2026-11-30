import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

// Static site (SSG). Cache Components / partial prefetching stay off:
// pages are prerendered at build time and served from Cloudflare.
const nextConfig: NextConfig = {};

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

export default withNextIntl(nextConfig);

initOpenNextCloudflareForDev();
