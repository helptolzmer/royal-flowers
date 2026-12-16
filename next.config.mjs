/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Serve photos from /public as-is. The free Vercel plan allows 5,000 image
    // transformations a month; the Kwiatomaty and O nas pages used it up.
    unoptimized: true,
  },
};

export default nextConfig;
