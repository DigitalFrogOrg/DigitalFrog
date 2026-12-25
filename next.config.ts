import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export served by nginx (see Dockerfile / nginx.conf)
  output: "export",
  // Compile-time checking of every internal <Link href>
  typedRoutes: true,
};

export default nextConfig;
