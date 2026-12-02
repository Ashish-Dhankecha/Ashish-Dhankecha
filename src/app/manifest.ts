import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ashish Dhankecha — AI Developer & Systems Builder",
    short_name: "Ashish Labs",
    description:
      "Portfolio of Ashish Dhankecha — architecting local SLM runtimes, autonomous agent architectures, and full-stack Next.js software through Ashish Labs.",
    start_url: "/",
    display: "standalone",
    background_color: "#292d32",
    theme_color: "#10b981",
    icons: [
      {
        src: "/logo.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
