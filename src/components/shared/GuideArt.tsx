import type { GuideDictionary } from "@/lib/data/guides";
import { Illustration, type Artwork } from "./Illustration";
import { palette } from "@/lib/constants/palette";
import styles from "./projectArt.module.css";

function Website({ glass, face, orange }: Artwork) {
  return (
    <>
      <g transform="matrix(.95 .26 0 1 77 17)">
        <rect x="11" y="-8" width="228" height="149" rx="8" fill={glass} stroke={palette.violet[200]} strokeWidth="2" />
        <rect width="228" height="149" rx="8" fill={face} stroke={palette.violet[100]} strokeWidth="2" />
        <path d="M1 22h226" stroke={palette.violet[100]} />
        {[0, 1, 2].map(n => <circle key={n} cx={14 + 11 * n} cy="11" r="3" fill={n ? palette.violet[100] : palette.coral[300]} />)}
        <rect x="83" y="7" width="124" height="8" rx="3" fill={palette.violet[900]} opacity=".55" />
        <path d="M15 46h72m-72 12h50" stroke={palette.violet[50]} strokeWidth="7" />
        <path d="M15 79h84m-84 10h56" stroke={palette.violet[200]} strokeWidth="4" />
        <rect x="15" y="108" width="66" height="18" rx="3" fill={orange} />
        <rect x="115" y="37" width="98" height="96" rx="4" fill={glass} />
        <circle cx="185" cy="61" r="13" fill={palette.coral[100]} />
        <path d="M115 98l31-31 50 66h-81Z" fill={palette.purple[700]} />
        <path d="M129 133l65-51 19 18v33Z" fill={palette.violet[800]} />
      </g>
      <g className={styles.lift}>
        <path d="M236 127l97 34-40 12 23 37-16 10-25-37-23 32Z" fill={palette["coral-red"][800]} />
        <path d="M236 121l97 34-40 12 23 37-16 10-25-37-23 32Z" fill={orange} stroke={palette.coral[100]} strokeWidth="2" />
        <path d="M236 121l57 46-18 10Z" fill={palette["coral-red"][700]} fillOpacity=".42" />
        <path d="M219 119l-19-2m24-11-13-15m28 11 3-17" stroke={palette.coral[200]} strokeLinecap="round" strokeWidth="4" />
      </g>
    </>
  );
}

function Report({ glass, face, orange }: Artwork) {
  return (
    <>
      <g transform="matrix(.96 -.23 0 1 94 78)">
        <rect x="-10" y="-9" width="213" height="137" rx="8" fill={glass} stroke={palette.violet[100]} />
        <rect width="213" height="137" rx="8" fill={face} stroke={palette.violet[100]} strokeWidth="2" />
        <path d="M16 21h49m8 0h8M16 33h92" stroke={palette.violet[100]} strokeWidth="4" />
        <path d="M18 53h176M18 83h176M18 113h176" stroke={palette.violet[100]} opacity=".4" strokeDasharray="4 5" />
        {[32, 54, 45, 70, 87].map((h,i) => <rect key={h} x={24 + 34*i} y={115-h} width="20" height={h} rx="2" fill={i === 4 ? orange : glass} />)}
        <path d="M18 116h176" stroke={palette.violet[100]} strokeWidth="2" />
      </g>
      <g transform="matrix(.96 .27 0 1 59 111)">
        <rect width="105" height="77" rx="6" fill={face} stroke={palette.violet[100]} strokeWidth="2" />
        <path d="M13 18h56m-56 14h78m-78 14h66m-66 14h42" stroke={palette.violet[100]} strokeWidth="5" />
        <path d="M66 60h25" stroke={palette.coral[300]} strokeWidth="5" />
      </g>
      <g className={styles.lift}>
        <circle cx="289" cy="74" r="46" fill={palette.violet[800]} stroke={palette.violet[100]} strokeWidth="2" />
        <circle cx="289" cy="68" r="46" fill={face} stroke={palette.violet[100]} strokeWidth="2" />
        <path d="M289 35v34l22 10" stroke={palette.coral[200]} strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M303 27a43 43 0 1 1-51 18" stroke={orange} strokeWidth="10" strokeLinecap="round" fill="none" />
      </g>
    </>
  );
}

function Prototype({ glass, face, orange }: Artwork) {
  return (
    <>
      {[0, 1, 2].map(level => (
        <g key={level} transform={`translate(198 ${173-level*39})`}>
          <path d="M-113 0V9L0 65 113 9V0" fill={palette.violet[900]} stroke={palette.violet[200]} strokeWidth="2" />
          <path d="M-113 0 0-56 113 0 0 56Z" fill={level === 2 ? glass : face} stroke={palette.violet[100]} strokeWidth="2" />
          <path d="M-75-18 38 38M-38-38 75 18M75-18-38 38M38-38-75 18" fill="none" stroke={palette.violet[100]} strokeWidth="1.5" opacity=".6" />
        </g>
      ))}
      <path d="M67 87v73m262-73v73M198 167v74" stroke={palette.coral[200]} strokeWidth="2" strokeDasharray="4 7" />
      <g className={styles.lift} stroke={palette.coral[100]} strokeWidth="2">
        <path d="M158 38l40-20 40 20v42l-40 20-40-20Z" fill={orange} />
        <path d="M198 58l40-20v42l-40 20Z" fill={palette["coral-red"][500]} />
        <path d="M158 38l40-20 40 20-40 20Z" fill={palette.coral[200]} />
      </g>
    </>
  );
}

const covers = {
"/poradniki/zwrot-z-automatyzacji":Report,
"/poradniki/ocena-agenta-ai":Prototype,
"/poradniki/synchronizacja-erp-crm":Report,
"/poradniki/api-czy-robot":Website,
"/poradniki/kontrola-kodu-ai":Website,
"/poradniki/harness-testowy":Prototype,
  "/poradniki/ile-kosztuje-strona-internetowa": Website,
  "/poradniki/automatyzacja-w-malej-firmie": Report,
  "/poradniki/proof-of-concept-a-mvp": Prototype,
} satisfies Record<keyof GuideDictionary, unknown>;

export function GuideArt({ path }: { path: keyof GuideDictionary }) {
  return <Illustration id={path.slice("/poradniki/".length)} Art={covers[path]} />;
}
