import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Explicitly set the project root to THIS project's directory.
    // Without this, Next.js detects C:\Users\ARYAN\package-lock.json
    // and incorrectly sets the workspace root to C:\Users\ARYAN\,
    // causing it to watch the entire OneDrive folder tree and triggering
    // endless HMR reloads from OneDrive's sync metadata writes.
    //
    // FIX: Use import.meta.dirname (Node.js 21.2+) instead of __dirname.
    // In Node.js 22, Next.js 16 loads next.config.ts as native ESM via
    // import(), where __dirname is undefined. path.resolve(undefined) throws
    // silently, the root override is never applied, and Turbopack falls back
    // to watching C:\Users\ARYAN\ — the OneDrive root — causing the HMR loop.
    root: import.meta.dirname,
  },
};

export default nextConfig;
