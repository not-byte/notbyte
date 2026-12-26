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

function School({ face, glass }: Artwork) {
  return (
    <>
      <g transform="matrix(.95 -.2 0 1 77 87)">
        <rect x="-8" y="7" width="216" height="152" rx="8" fill={glass} stroke={palette.violet[300]} />
        <rect width="216" height="152" rx="8" fill={face} stroke={palette.violet[100]} strokeWidth="2" />
        <path d="M1 22H215" stroke={palette.violet[100]} />
        <path d="M15 12h6m5 0h6m4 0h6M18 56h78m-78 16h65m-65 16h48" stroke="#fff9ee" strokeWidth="6" />
        <path d="M18 116h59" stroke="#f6d668" strokeWidth="17" />
        <g className={styles.lift}>
          <circle cx="158" cy="69" r="36" fill="#f6d668" />
          <path d="M139 92q17 8 15 23v3h15v-3q-1-16 13-21" fill="#f6d668" stroke="#f6d668" strokeWidth="5"/>
          <path d="M152 117h19m-17 8h15m-9-13c-1-32-26-52-6-52q10 0 7 11q-3-19 9-13c14 6-7 32-6 54" stroke="#363243" strokeWidth="4" fill="none" />
        </g>
      </g>
    </>
  );
}

export function ProjectArt({ id }: { id: SmallProject["id"] }) {
  const Art = { tournament: Court, post_manager: Editor, eureka: School }[id];
  return <Illustration id={id} Art={Art} />;
}
