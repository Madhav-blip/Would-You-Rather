import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Would You Rather - The Ultimate Decision Game",
    short_name: "Would You Rather",
    description:
      "Play the most addictive Would You Rather game online. 300+ questions, daily challenges, streaks, and achievements.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b0a14",
    theme_color: "#7c5cff",
    icons: [
      {
        src: "/icon",
        sizes: "64x64",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
