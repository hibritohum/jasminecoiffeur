import type { MetadataRoute } from "next";
import { asset } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Jasmine Coiffeur – Hair Design & Beauty Center",
    short_name: "Jasmine Coiffeur",
    start_url: asset("/tr/"),
    display: "standalone",
    background_color: "#F5F0E8",
    theme_color: "#171615",
    icons: [
      { src: asset("/icon-192.png"), sizes: "192x192", type: "image/png" },
      { src: asset("/icon-512.png"), sizes: "512x512", type: "image/png" },
    ],
  };
}
