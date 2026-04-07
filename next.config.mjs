/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            // Appwrite Cloud – covers fra, nyc, sfo, lon, sgp regions
            { protocol: "https", hostname: "fra.cloud.appwrite.io" },
            { protocol: "https", hostname: "nyc.cloud.appwrite.io" },
            { protocol: "https", hostname: "sfo.cloud.appwrite.io" },
            { protocol: "https", hostname: "lon.cloud.appwrite.io" },
            { protocol: "https", hostname: "sgp.cloud.appwrite.io" },
            { protocol: "https", hostname: "cloud.appwrite.io" },
            // Self-hosted Appwrite
            { protocol: "http", hostname: "localhost" },
            { protocol: "https", hostname: "localhost" },
        ],
    },
};

export default nextConfig;
