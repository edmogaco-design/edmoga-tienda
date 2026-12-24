import type { NextConfig } from "next";

// Bold (botón de pagos) carga su script y su checkout desde dominios *.bold.co.
const BOLD = "https://*.bold.co";
// Medición (src/components/Medicion.tsx): Google Analytics 4 y Pixel de Meta.
const GOOGLE = "https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com";
const META = "https://connect.facebook.net https://www.facebook.com";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${BOLD} ${GOOGLE} ${META}` + (process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""),
  `style-src 'self' 'unsafe-inline' ${BOLD}`,
  "img-src 'self' data: blob: https:",
  `font-src 'self' data: ${BOLD}`,
  `connect-src 'self' ${BOLD} ${GOOGLE} ${META}`,
  `frame-src ${BOLD} ${META}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  `form-action 'self' ${BOLD}`,
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Audífonos se unió a Tecnología el 2026-12-18.
  async redirects() {
    return [
      { source: "/categoria/audifonos", destination: "/categoria/tecnologia", permanent: true },
      // Una sola dirección para Google: www.edmoga.com → edmoga.com.
      { source: "/:path*", has: [{ type: "host", value: "www.edmoga.com" }], destination: "https://edmoga.com/:path*", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
