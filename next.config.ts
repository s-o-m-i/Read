import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "index, follow" }],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/tasbih-counter", destination: "/", permanent: true },
      { source: "/digital-tasbih", destination: "/", permanent: true },
      { source: "/dhikr-counter", destination: "/", permanent: true },
      { source: "/zikr-counter", destination: "/", permanent: true },
      { source: "/online-tasbih-counter", destination: "/", permanent: true },
      { source: "/tasbeeh-counter", destination: "/", permanent: true },
      { source: "/dua-qunoot", destination: "/duas/dua-qunoot", permanent: true },
    ];
  },
};

export default nextConfig;
