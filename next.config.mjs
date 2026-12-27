import { networkInterfaces } from "node:os";

// This machine's own addresses. `next dev` only trusts "localhost" by default;
// opened through 127.0.0.1 or the Network URL (e.g. from a phone) the page
// renders but never hydrates, so every button is dead.
const ownAddresses = Object.values(networkInterfaces())
  .flat()
  .filter((a) => a?.family === "IPv4")
  .map((a) => a.address);

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export -> produces a portable ./out folder with no server dependency.
  output: "export",
  // next/image optimization needs a server; disable so placeholders/assets work on static hosts.
  images: { unoptimized: true },
  // Emit /about/index.html style routes so the export serves cleanly from any static host.
  trailingSlash: true,
  // Development only; has no effect on the exported site.
  allowedDevOrigins: ownAddresses,
};

export default nextConfig;
