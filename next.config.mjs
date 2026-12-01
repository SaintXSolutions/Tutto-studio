/** @type {import('next').NextConfig} */
const nextConfig = {
  // Firebase Hosting serves the generated static site directly.
  output: "export",
  images: {
    // Images are local assets, so no server-side image optimizer is needed.
    unoptimized: true,
  },
};

export default nextConfig;
