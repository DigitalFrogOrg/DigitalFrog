/** @type {import('next').NextConfig} */
const nextConfig = {
    output: "export",
    // Lets a verification build run alongside `next dev` without clobbering its .next folder:
    // NEXT_DIST_DIR=.next-build npm run build
    distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
