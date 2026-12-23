import { logoPath } from "@/lib/constants/brand";
import type { ServiceKey } from "@/lib/data/servicePricing";
import styles from "./catalogue.module.css";

const lines: Record<ServiceKey | "letter" | "done", string> = {
  "/agenci-ai": "M-14 -7h28v18h-28z M-7 0v4M7 0v4M0 -7v-8h-4M-18 0v4M18 0v4",
  "/integracje-systemow": "M-12 -14v8m8 -8v8m-11 0h14v4a7 7 0 0 1-14 0zM-8 5v5c0 6 16 6 16-2v-5M4-4h8v7H4zm2-6v6m4-6v6",
  "/mvp-prototypy": "M0 -16l15 8v16l-15 8-15-8v-16zM0 16V0l15-8M0 0l-15-8",
  "/tworzenie-stron": "M-16 -12h32v24h-32zM-16 -5h32M-7 12V-5M-12 -9h1m3 0h1",
  "/tworzenie-aplikacji": "M-16 -9l16-7 16 7-16 7zM-16 0l16 7 16-7M-16 8l16 7 16-7",
  "/automatyzacja-procesow": "M-15 -13h11v11h-11zM4 3h11v11H4zM-10 -2v7q0 4 5 4h9M-4-8h9q5 0 5 4v7",
  letter: "M-16 -11h32v22h-32zM-16 -11L0 2l16-13M-16 11l11-12m10 0 11 12",
  done: "M-13 0l9 9 18-19",
};

function Module({ symbol }: { symbol: keyof typeof lines | "brand" }) {
  return (
    <g strokeLinejoin="round" strokeWidth="1.25">
      <path d="M-46 6v8l46 22 46-22V6" fill="#382943" stroke="#9971b0" />
      <path d="M0 28v8l46-22V6" fill="#291b3a" stroke="#9971b0" />
      <path d="M0 -16l46 22L0 28-46 6Z" fill="#493257" stroke="#dfb1f1" />
      <path d="M-37 5L0 23 37 5" fill="none" stroke="#ff976b" strokeWidth="2" />
      <g className={styles.chip}>
        <path d="M-33 0v5L0 21 33 5V0" fill="#8a498f" stroke="#e9b9fb" />
        <path d="M0 -16L33 0 0 16-33 0Z" fill="#7d419e" stroke="#f6dbff" />
        <g transform="translate(0 -10) skewY(-12)">
          <path d="M-23 -21h43l4 4v32l-4 4h-43z" fill="#4a2759" stroke="#edbafb" />
          <path d="M-23 -21h39l4 4v32l-4 4h-39l-4-4v-32z" fill="#281839" stroke="#e6c6f4" />
          {symbol === "brand" ? <path d={logoPath} fill="white" fillRule="evenodd" transform="translate(-17 -15) scale(5.5)" /> :
            <path d={lines[symbol]} transform="translate(-3 -1) scale(.86)" fill="none" stroke={symbol === "done" ? "#ffa580" : "#f7e6ff"} strokeLinecap="round" strokeWidth="2.6" />}
        </g>
      </g>
    </g>
  );
}

export function OfferArt({ path }: { path: ServiceKey }) {
  return <svg className={styles.glyph} viewBox="-50 -42 100 82" aria-hidden="true"><Module symbol={path} /></svg>;
}

export function PipelineArt() {
  const wire = "M68 104l84-42 124 59 129-64M68 104l124 61 84-44 97 48 124-62";
  return (
    <svg viewBox="0 0 556 245" className={styles.pipeline} aria-hidden="true" fill="none">
      <path d={wire} stroke="var(--icon)" strokeWidth="2" opacity=".62" />
      <path d={wire} stroke="var(--accent)" strokeWidth="3" strokeDasharray="9 170" className={styles.signal} />
      <g transform="translate(66 99)"><Module symbol="letter" /></g>
      <g transform="translate(152 58) scale(.68)"><Module symbol="/integracje-systemow" /></g>
      <g transform="translate(191 166) scale(.74)"><Module symbol="/tworzenie-aplikacji" /></g>
      <g transform="translate(276 112) scale(1.45)"><Module symbol="brand" /></g>
      <g transform="translate(405 51) scale(.85)"><Module symbol="/agenci-ai" /></g>
      <g transform="translate(376 168) scale(.75)"><Module symbol="/tworzenie-stron" /></g>
      <g transform="translate(494 98)"><Module symbol="done" /></g>
    </svg>
  );
}
