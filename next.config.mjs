/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config) => {
    // Konva pulls in `canvas` (a node-side optional dep) via its Node entry point even
    // when we only use it client-side. Since the canvas package is unused at runtime here,
    // mark it external so webpack doesn't try to bundle it into the server build.
    config.externals = [...(config.externals || []), { canvas: "commonjs canvas" }];
    // unzipper >= 0.12 (pulled in by exceljs) lazily requires `@aws-sdk/client-s3` inside
    // `Open.s3_v3`. exceljs only uses `unzip.Parse`, so that require never runs; alias it
    // to an empty module so webpack doesn't fail resolving a package we don't install.
    config.resolve.alias = { ...(config.resolve.alias || {}), "@aws-sdk/client-s3": false };
    return config;
  },
};

export default nextConfig;
