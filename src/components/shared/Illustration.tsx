import type { ComponentType } from "react";
import { palette } from "@/lib/constants/palette";
import styles from "./projectArt.module.css";

export type Artwork = { glass: string; face: string; orange: string };

export function Illustration({ id, Art }: { id: string; Art: ComponentType<Artwork> }) {
  const glass = `url(#${id}-glass)`, face = `url(#${id}-face)`, orange = `url(#${id}-orange)`;
  return (
    <svg aria-hidden="true" viewBox="0 0 400 300" className={styles.art} strokeLinejoin="round">
      <defs>
        <linearGradient id={`${id}-face`} x1="0" x2="1" y1="0" y2="1">
          <stop stopColor={palette.violet[400]} />
          <stop offset=".54" stopColor={palette.violet[700]} />
          <stop offset="1" stopColor={palette["light-gray"][900]} />
        </linearGradient>
        <linearGradient id={`${id}-glass`} x2="0" y2="1">
          <stop stopColor={palette.violet[100]} stopOpacity=".87" />
          <stop offset="1" stopColor={palette.violet[400]} stopOpacity=".58" />
        </linearGradient>
        <radialGradient id={`${id}-orange`} cx=".32" cy=".2" r=".92">
          <stop stopColor={palette.coral[100]} />
          <stop offset=".55" stopColor={palette.coral[400]} />
          <stop offset="1" stopColor={palette["coral-red"][500]} />
        </radialGradient>
      </defs>
      <g strokeWidth="1.5">
        <path d="M31 173l213-107 124 62v22L155 257 31 195Z" fill={palette.violet[900]} stroke={palette.violet[300]} />
        <path d="M31 173l124 62v22L31 195Z" fill={palette.purple[700]} />
        <path d="M32 186l123 61 212-107" stroke={palette.violet[100]} strokeWidth="3" fill="none" />
        <path d="M31 173l213-107 124 62-213 107Z" fill={face} stroke={palette.violet[100]} />
        <path d="M53 173l191-96 102 51-191 96Z" fill={palette["light-gray"][900]} stroke={palette.violet[300]} />
        <path d="M80 210l25 12m163-31 26-13" stroke={palette.coral[200]} strokeWidth="4" />
      </g>
      <Art glass={glass} face={face} orange={orange} />
    </svg>
  );
}
