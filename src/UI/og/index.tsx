import { ImageResponse } from "next/og";
import { brand, logoPath } from "@/lib/constants/brand";
import { palette, withAlpha } from "@/lib/constants/palette";
import type { SmallProject } from "@/lib/model/project";

export const projectOgSize = { width: 1200, height: 630 };

export function projectOgImage({ title, summary, kind, status }: SmallProject) {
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
          <div style={{ display: "flex", fontSize: 104, letterSpacing: -5 }}>
            {title}<span style={{ color: brand.coral }}>_</span>
          </div>
          <div style={{ marginTop: 22, maxWidth: 850, fontSize: 35, lineHeight: 1.35 }}>
            {summary}
          </div>
        </div>
      </div>
    </div>,
    projectOgSize
  );
}
