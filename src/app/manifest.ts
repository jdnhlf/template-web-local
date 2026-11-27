import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "template-web-local",
    short_name: "template-web-local",
    description:
      "A small Next.js starter with no backend: app router, TypeScript, Tailwind, and a counter that persists to the browser's IndexedDB.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#18181b",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        purpose: "any",
      },
    ],
  };
}
