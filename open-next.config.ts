import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Static site for now: no incremental cache (no ISR yet).
export default defineCloudflareConfig();
