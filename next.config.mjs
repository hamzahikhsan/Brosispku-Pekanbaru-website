import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    formats: ["image/webp"],
  },
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/pekanbaru-guide", destination: "/panduan-pekanbaru", permanent: true },
      { source: "/advertise-with-us", destination: "/pasang-iklan", permanent: true },
      { source: "/id/:id/:slug", destination: "/post/:id/:slug", permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
