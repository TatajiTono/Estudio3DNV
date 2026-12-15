import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const repoName = "Estudio3DNV"; // <-- Cambiá esto por el nombre exacto de tu repo

const nextConfig: NextConfig = {
  output: "export",
  basePath: isProd ? `/${repoName}` : "",
  assetPrefix: isProd ? `/${repoName}/` : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;