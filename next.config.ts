import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/calories-burned-calculator",
        destination: "/",
        permanent: true,
      },
      {
        source: "/blog/category/treadmill-&-workouts",
        destination: "/blog/category/treadmill-and-workouts",
        permanent: true,
      },
      {
        source: "/blog/category/calories-&-nutrition",
        destination: "/blog/category/calories-and-nutrition",
        permanent: true,
      },
      {
        source: "/blog/category/steps-&-distance",
        destination: "/blog/category/steps-and-distance",
        permanent: true,
      },
      {
        source: "/blog/pace-and-speed",
        destination: "/blog/category/pace-and-speed",
        permanent: true,
      },
      {
        source: "/blog/beginners-and-seniors",
        destination: "/blog/category/beginners-and-seniors",
        permanent: true,
      },
      {
        source: "/blog/walking-basics",
        destination: "/blog/category/walking-basics",
        permanent: true,
      },
      {
        source: "/how-many-miles-is-10000-steps",
        destination: "/steps-to-miles-calculator",
        permanent: true,
      },
      {
        source: "/10-000-steps-guide",
        destination: "/steps-to-miles-calculator",
        permanent: true,
      },
      {
        source: "/blog/active-vs-total-calories-difference",
        destination: "/fitness-apps-and-trackers",
        permanent: true,
      },
      {
        source: "/blog/how-accurate-are-apple-watch-and-fitness-tracker-calories",
        destination: "/fitness-apps-and-trackers",
        permanent: true,
      },
      {
        source: "/blog/category/fitness-trackers-and-tech",
        destination: "/fitness-apps-and-trackers",
        permanent: true,
      },
      {
        source: "/blog/is-walking-20000-steps-a-day-too-much",
        destination: "/how-many-steps-a-day",
        permanent: true,
      },
      {
        source: "/marathon-pace-chart",
        destination: "/",
        permanent: true,
      },
      {
        source: "/bmi-calculator",
        destination: "/",
        permanent: true,
      },
      {
        source: "/weight-converter",
        destination: "/",
        permanent: true,
      },
      {
        source: "/blog/calories-per-gram-protein-carbs-fat",
        destination: "/",
        permanent: true,
      },
      {
        source: "/blog/is-cycling-or-swimming-good-for-weight-loss",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
