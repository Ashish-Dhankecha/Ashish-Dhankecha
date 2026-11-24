import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ashish Dhankecha — AI Developer & Systems Builder",
    short_name: "Ashish Labs",
    description:
      "Personal build lab of Ashish Dhankecha — AI Developer & Systems Builder. Building cognitive runtimes, sovereign local SLM inference, and autonomous agent architectures.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#059669",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
