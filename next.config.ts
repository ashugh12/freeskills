import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  // Set to /freeskills when publishing to GitHub Pages.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
};

export default config;
