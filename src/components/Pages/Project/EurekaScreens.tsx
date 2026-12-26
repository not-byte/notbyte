import Image from "next/image";
import { preload } from "react-dom";
import styles from "./cover.module.css";

type Props = {
  file: string;
  desktopAlt: string;
  phoneAlt?: string;
  eager?: boolean;
  children?: React.ReactNode;
};

// Both the gallery and the project list can use the CDN copies, even on a cold first visit.
export function EurekaScreens({ file, desktopAlt, phoneAlt = "", eager = false, children }: Props) {
  const desktop = "(min-width: 1466px) 610px, (min-width: 820px) 40vw, 75vw";
  const mobile = "(min-width: 1466px) 158px, (min-width: 820px) 11vw, 20vw";
  const original = "/projects/eureka/" + file;
  const preview = "/projects/eureka/previews/" + file;
  const loading = eager ? "eager" : "lazy";
  const srcSet = preview + "-640.avif 640w, " + preview + "-1280.avif 1280w";
  if (eager && file === "home") {
    preload(preview + "-640.avif", {
      as: "image", type: "image/avif", imageSrcSet: srcSet, imageSizes: desktop, fetchPriority: "high",
    });
  }

  return (
    <div className={styles.eureka}>
      <picture>
        <source type="image/avif" sizes={desktop} srcSet={srcSet} />
        <Image unoptimized src={original + ".jpg"} alt={desktopAlt} width={1344} height={910} sizes={desktop}
          fetchPriority={eager ? "high" : "auto"} loading={loading} />
      </picture>
      <picture>
        <source type="image/avif" sizes={mobile} srcSet={preview + "-phone-192.avif 192w, " + preview + "-phone-390.avif 390w"} />
        <Image unoptimized src={original + "-phone.jpg"} alt={phoneAlt} width={390} height={844} sizes={mobile} loading={loading} />
      </picture>
      {children}
    </div>
  );
}
