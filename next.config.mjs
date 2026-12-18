/* =============================================================================
   next.config.mjs
   Next.js configuration. Kept minimal for now: no CMS, no remote images.
   When Payload is added later, wrap this config with withPayload().
   ============================================================================= */

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Add remote image domains here later (e.g. an R2 bucket for CMS uploads)
    remotePatterns: [],
  },
};

export default nextConfig;
