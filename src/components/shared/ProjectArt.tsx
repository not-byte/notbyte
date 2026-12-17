import type { SmallProject } from "@/lib/model/project";
import { palette } from "@/lib/constants/palette";
import styles from "./projectArt.module.css";
import { Illustration, type Artwork } from "./Illustration";

function Court({ glass, face, orange }: Artwork) {
  return (
    <>
      <g transform="matrix(.86 -.43 .86 .43 31 173)">
        <rect width="248" height="144" rx="8" fill={face} stroke={palette.violet[200]} strokeWidth="2" />
        <path d="M124 0V144H0V0Z" fill={palette.violet[500]} opacity=".22" />
        <g fill="none" stroke={palette.violet[100]} strokeWidth="1.8">
          <rect x="9" y="9" width="230" height="126" />
          <circle cx="124" cy="72" r="20" />
          <path d="M124 9V135" />
          {[0, 1].map((side) => (
            <g key={side} transform={side ? "translate(248) scale(-1 1)" : undefined}>
              <path d="M9 49H55V95H9" fill={palette.violet[400]} fillOpacity=".45" />
              <circle cx="55" cy="72" r="17" />
              <path d="M9 15H31A57 57 0 0 1 31 129H9" />
            </g>
          ))}
        </g>
      </g>
      {[0, 1].map((side) => (
        <g key={side} transform={side ? "translate(398 -98) scale(-1 1)" : undefined}>
          <path d="M87 208v-61h13" stroke={palette.violet[900]} strokeWidth="9" fill="none" />
          <path d="M86 207v-61h13" stroke={palette.violet[200]} strokeWidth="3" fill="none" />
          <path d="M82 116l34 17v30l-34-17Z" fill={glass} stroke={palette.violet[100]} strokeWidth="2" />
          <path d="M91 133l15 7v11l-15-7Z" stroke={palette.coral[50]} fill="none" />
          <path d="M101 146l4 14h10l4-14" stroke={palette.violet[100]} strokeWidth="1.3" fill="none" />
          <ellipse cx="110" cy="146" rx="11" ry="5" stroke={palette.coral[300]} strokeWidth="3" fill="none" />
        </g>
      ))}
      <path d="M157 133Q207 11 288 45" stroke={palette.coral[300]} strokeDasharray="4 7" strokeWidth="2" fill="none" />
      <g className={styles.lift}>
        <circle cx="202" cy="69" r="25" fill={orange} stroke={palette.coral[100]} strokeWidth="1.6" />
        <path d="M178 65q21-2 48 9m-17-29-13 48m-6-45q12 10-10 33m43-26q-24 13-9 35" fill="none" stroke={palette["coral-red"][900]} strokeWidth="2.4" />
      </g>
    </>
  );
}

function Editor({ glass, face, orange }: Artwork) {
  return (
    <>
      <g transform="matrix(.98 -.22 0 1 86 103)">
        {[-2, -1].map((n) => (
          <rect key={n} x={n * 10} y={n * 17} width="204" height="130" rx="8" fill={glass} stroke={palette.violet[200]} />
        ))}
        <rect x="-5" y="-2" width="204" height="134" rx="8" fill={palette.violet[700]} stroke={palette.violet[300]} />
        <rect width="204" height="134" rx="8" fill={face} stroke={palette.violet[100]} strokeWidth="2" />
        <circle cx="27" cy="24" r="12" fill={orange} />
        <path d="M49 19h65M49 30h43" stroke={palette.violet[50]} strokeWidth="5" />
        <rect x="16" y="48" width="172" height="60" rx="4" fill={glass} />
        <path d="M16 102l41-31 31 18 42-31 58 45v5H16Z" fill={palette.violet[800]} />
        <circle cx="97" cy="69" r="11" fill={orange} />
        <path d="M16 120h74m9 0h18" stroke={palette.violet[200]} strokeWidth="4" />
      </g>
      <g className={styles.lift} strokeLinejoin="round">
        <path d="M221 90l126-66-34 95-28-21-19 18-3-19Z" fill={palette["coral-red"][800]} />
        <path d="M221 82l126-58-34 86-33-21-15 19-4-18Z" fill={orange} stroke={palette.coral[100]} strokeWidth="2" />
        <path d="M261 90l86-66-68 65-14 19Z" fill={palette["coral-red"][700]} />
        <path d="M265 108l14-19 9 6Z" fill={palette.coral[200]} />
      </g>
    </>
  );
}

function Terminal({ glass, face, orange }: Artwork) {
  return (
    <>
      <g transform="matrix(.94 .25 0 1 90 18)">
        <rect x="8" y="-5" width="226" height="145" rx="8" fill={glass} stroke={palette.violet[200]} />
        <rect width="226" height="145" rx="8" fill={face} stroke={palette.violet[100]} strokeWidth="2" />
        <rect x="9" y="29" width="208" height="108" rx="3" fill={palette.night[900]} />
        {[0, 1, 2].map((i) => <circle key={i} cx={19 + 14 * i} cy="15" r="4" fill={i === 0 ? palette.coral[300] : palette.violet[100]} />)}
        <path d="M26 44l9 8-9 8m16 0h13" stroke={palette.coral[300]} strokeWidth="4" fill="none" />
        <path d="M46 51h86m-86 41h57m-77 24h34" stroke={palette.violet[100]} strokeWidth="5" />
        <path d="M26 80h28m9 0h44m-42 36h52" stroke={palette.violet[300]} strokeWidth="5" />
        <path d="M114 80h44m-51 12h26" stroke={palette.coral[300]} strokeWidth="5" />
      </g>
      <g className={styles.lift}>
        <path d="M267 154l33-18 29 16v36l-33 20-30-18Z" fill={palette["coral-red"][800]} />
        <path d="M267 150l32-18 30 16v36l-32 19-30-17Z" stroke={palette.coral[100]} strokeWidth="2" fill={orange} />
        <path d="M281 165l12 12 22-25" stroke={palette.purple[900]} strokeWidth="7" strokeLinejoin="round" fill="none" />
      </g>
    </>
  );
}

export function ProjectArt({ id }: { id: SmallProject["id"] | "terminal" }) {
  const Art = { tournament: Court, post_manager: Editor, terminal: Terminal }[id];
  return <Illustration id={id} Art={Art} />;
}
