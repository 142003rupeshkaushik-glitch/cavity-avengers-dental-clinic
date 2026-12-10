import type { MetadataRoute } from "next";
import { brand } from "@/config/brand";
import { business } from "@/config/business";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: business.name,
    short_name: business.shortName,
    start_url: "/",
    display: "browser",
    background_color: brand.ivory,
    theme_color: brand.ivory,
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
