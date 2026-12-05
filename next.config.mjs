const nextConfig = {
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "Referrer-Policy", value: "no-referrer" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
    ] }, { source: "/e/:path*", headers:[{key:"Cache-Control",value:"private, no-store"}] }, { source: "/published/:path*", headers:[{key:"Cache-Control",value:"private, no-store"}] }];
  },
};
export default nextConfig;
