import { ImageResponse } from "next/og";
import { brand, logoPath } from "@/lib/constants/brand";
import { palette, withAlpha } from "@/lib/constants/palette";
import { textFor } from "@/lib/i18n";
import type { PublicPage } from "@/lib/publicPages";
import type { SmallProject } from "@/lib/model/project";

export const projectOgSize = { width: 1200, height: 630 };

export function projectOgImage(project: SmallProject) {
  return ogCard(project);
}

export function pageOgImage(entry: PublicPage) {
  const { lang, page } = entry;
  const t = textFor.bind(null, lang);
  const section = {
    homepage: "notbyte.com",
    labsPage: "notByte Labs",
    servicesPage: t("Usługi", "Services", "Leistungen"),
    service: t("Usługi", "Services", "Leistungen"),
    guide: t("Poradniki", "Guides", "Ratgeber"),
    guidesPage: t("Poradniki", "Guides", "Ratgeber"),
    processPage: t("Współpraca", "How we work", "Zusammenarbeit"),
    portfolioPage: t("Realizacje", "Projects", "Referenzen"),
    project: t("Realizacje", "Projects", "Referenzen"),
    topic: entry.kind === "topic" ? entry.page.topic : "",
  };
  return ogCard({ title: page.title, kind: section[entry.kind], status: lang.toUpperCase() });
}

type Card = Pick<SmallProject, "title" | "kind" | "status"> & { summary?: string };

function ogCard({ title, summary, kind, status }: Card) {
  const longestWord = Math.max(...title.split(" ").map(word => word.length));
  const size = Math.min(title.length > 50 ? 72 : title.length > 34 ? 80 : 96, Math.floor(1660 / longestWord));
  const line = `1px solid ${withAlpha(palette["light-gray"][100], 0.2)}`;
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        padding: "0 60px",
        color: palette.periwinkle[50],
        background: `linear-gradient(145deg, ${palette.night[900]} 32%, ${palette.purple[900]} 62%, ${brand.royal} 84%, ${brand.coral} 100%)`,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: "100%", borderLeft: line, borderRight: line }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: line,
            padding: "40px 42px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", fontSize: 38, letterSpacing: -1 }}>
            <svg width="48" height="48" viewBox="0 0 5 5" fill={palette.periwinkle[50]}>
              <path fillRule="evenodd" d={logoPath} />
            </svg>
            <span style={{ marginLeft: 18 }}>notByte</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", fontSize: 25 }}>
            {kind}
            <div style={{ margin: "0 18px", background: brand.coral, width: 9, height: 9 }} />
            {status}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1, padding: "0 42px" }}>
          <div style={{ fontSize: size, lineHeight: 1.07, letterSpacing: -size * 0.045 }}>
            {title}
          </div>
          {summary ? (
            <div style={{ marginTop: 22, maxWidth: 850, fontSize: 35, lineHeight: 1.35 }}>
              {summary}
            </div>
          ) : (
            <div style={{ marginTop: 38, width: 110, height: 7, background: brand.coral }} />
          )}
        </div>
      </div>
    </div>,
    projectOgSize
  );
}
