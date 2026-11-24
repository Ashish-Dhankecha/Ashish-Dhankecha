export interface SiteMetadata {
  name: string;
  title: string;
  description: string;
  url: string;
  ogImage?: string;
  author: {
    name: string;
    twitter?: string;
    github?: string;
  };
}
