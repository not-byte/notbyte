import { tournamentPhoto } from "./data/projects/media";

// Originals stay available to crawlers. Only 4:3 hero images are pre-rendered.
export function heroVariants(source: string) {
    const photo = source === tournamentPhoto;
    const name = photo
        ? "tournament"
        : source
              .split("/")
              .pop()!
              .replace(/\.png$/, "");
    const widths = photo ? [360, 600, 768, 960, 1200] : [360, 600, 960, 1200];
    return widths.map((width) => ({
        width,
        src: "/cards/hero-" + name + "-" + width + (photo ? ".avif" : ".webp"),
    }));
}
