import type { MetadataRoute } from "next";
import { DATA } from "@/data/resume";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: DATA.name,
    short_name: "IVO",
    description: DATA.description,
    start_url: "/",
    display: "standalone",
    background_color: "#fafafa",
    theme_color: "#0a0a0a",
    icons: [
      { src: "/icon3.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon4.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
