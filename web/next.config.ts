import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Shiki highlights source files on the server at build time; load it from
  // node_modules instead of bundling its grammars.
  serverExternalPackages: ["shiki"],
};

export default nextConfig;
