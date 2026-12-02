import { SiteMetadata } from "@/types/content";

export const siteConfig: SiteMetadata & { labUrl: string } = {
  name: "Ashish Dhankecha",
  title: "Ashish Dhankecha — AI Developer & Systems Builder | Ashish Labs",
  description:
    "Portfolio of Ashish Dhankecha, a Computer Engineering student and systems builder in Surat. Architecting local SLM runtimes, autonomous agent architectures, and full-stack Next.js software through Ashish Labs.",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://www.ashishdhankecha.com",
  labUrl: process.env.NEXT_PUBLIC_LAB_URL || "https://lab.ashishdhankecha.com",
  author: {
    name: "Ashish Dhankecha",
    github: "Ashish-Dhankecha",
    twitter: "Ashishdhankecha",
  },
};
