import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Akhil T J — Museologist, Portfolio & Heritage Careers",
    short_name: "Akhil T J",
    description:
      "Official platform of Akhil Thattaruparambil Jayan: museology portfolio, heritage jobs, and free CV and cover-letter builders.",
    start_url: "/",
    display: "standalone",
    background_color: "#f1fbf7",
    theme_color: "#0f766e",
    orientation: "portrait-primary",
    categories: ["education", "culture", "productivity", "business"],
    icons: [
      {
        src: "/icon.svg?v=2",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/images/akhiltj-mark.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
