import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Akhil T J — Museologist & Heritage Professional",
    short_name: "Akhil T J",
    description:
      "Portfolio of Akhil Thattaruparambil Jayan and curated official heritage career portals.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf7f2",
    theme_color: "#14532d",
    icons: [
      {
        src: "/icon.svg?v=2",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
