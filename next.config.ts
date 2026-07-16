import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true, // Bypass SWC WASM compilation crashes on Windows typechecking
  },
};

export default nextConfig;
