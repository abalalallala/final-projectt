import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FreshDate",
    short_name: "FreshDate",
    description:
      "Fridge-centered smart shopping & meal planner to eliminate food waste.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#FFFFFF",
    icons: [
      {
        src: "/apple-icon?v=4",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/icon?v=4",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
