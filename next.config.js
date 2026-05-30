/** @type {import('next').NextConfig} */
const nextConfig = {
    // Do NOT use 'output: export' — that would bake API routes at build time.
    // Server-side rendering is required so /api/* routes run on every request.
    reactStrictMode: true,
};

module.exports = nextConfig;
