import { getImageProps } from "next/image";
import { preload } from "react-dom";
import { tournamentPhoto } from "@/lib/data/projects/media";
import { heroVariants } from "@/lib/heroImages";

type Props = {
    src: string;
    alt: string;
    sizes: string;
    eager?: boolean;
    diagram?: boolean;
};

// Preload the same candidate as <picture>. Reuse the tournament variant in the gallery.
export function ResponsiveImage({ src, alt, sizes, eager, diagram }: Props) {
    // Let the browser select the source without hydrating each static image.
    const { props } = getImageProps({
        src, alt, sizes,
        ...(diagram
            ? { width: 1200, height: 900 }
            : { fill: true, className: "object-cover" }),
        loading: eager ? "eager" : "lazy",
        decoding: eager ? "sync" : "async",
        fetchPriority: eager ? "high" : "auto",
    });
    const image = <img {...props} alt={alt} />;
    if (src !== tournamentPhoto && !diagram) return image;
    const variants = heroVariants(src);
    const srcSet = variants
        .map(({ src, width }) => src + " " + width + "w")
        .join(", ");
    const type = diagram ? "image/webp" : "image/avif";
    if (eager) {
        preload(variants[0].src, {
            as: "image",
            type,
            imageSrcSet: srcSet,
            imageSizes: sizes,
            fetchPriority: "high",
        });
    }
    return (
        <picture>
            <source type={type} srcSet={srcSet} sizes={sizes} />
            {image}
        </picture>
    );
}
