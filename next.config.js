const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "image.tmdb.org",
        pathname: "/t/p/**", // matches all paths under /t/p/
      },
    ],
  },
};

module.exports = nextConfig;
