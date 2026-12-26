import { Bot, CalendarDays, Check, CodeXml, Coins, GitPullRequest, Mail, PlugZap, Settings2, ShieldCheck, type LucideIcon } from "lucide-react";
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

function Seal({ fill, icon: Icon, x, y }: { fill: string; icon: LucideIcon; x: number; y: number }) {
  return (
    <g className={styles.lift}>
      <g transform={`translate(${x} ${y}) skewY(-12)`}>
        <circle cx="7" cy="8" r="44" fill={palette["coral-red"][800]} stroke={palette.coral[100]} strokeWidth="2" />
        <circle r="44" fill={fill} stroke={palette.coral[100]} strokeWidth="2" />
        <Icon x="-26" y="-26" width="52" height="52" stroke={palette.night[900]} strokeWidth="1.85" />
      </g>
    </g>
  );
}

function Savings({ face, orange, glass }: Artwork) {
  return (
    <>
      {[0, 1, 2].map(n => (
        <g key={n} transform={`translate(${110 + 70 * n} ${169 - 26 * n})`}>
          {Array.from({ length: n * 2 + 2 }, (_, i) => <g key={i} transform={`translate(0 ${-i * 13})`}>
            <path d="M-41 0v11a41 19 0 0 0 82 0V0Z" fill={n === 2 ? orange : face} stroke={palette.violet[100]} strokeWidth="1.5" />
            <ellipse rx="41" ry="19" fill={n === 2 ? orange : glass} stroke={palette.violet[50]} strokeWidth="1.6" />
          </g>)}
        </g>
      ))}
      <path d="M55 124l66-55 39 5 19-38m-19 5 23-11 6 24" fill="none" stroke={palette.coral[300]} strokeWidth="6" strokeLinecap="round" />
    </>
  );
}

function Agent({ face, orange, glass }: Artwork) {
  return (
    <>
      <g transform="matrix(.96 .23 0 1 98 18)">
        <rect x="11" y="-7" width="188" height="138" rx="8" stroke={palette.violet[100]} fill={glass} strokeWidth="2"/>
        <rect width="188" height="138" rx="8" stroke={palette.violet[100]} fill={face} strokeWidth="2"/>
        <Bot width="112" height="112" x="38" y="12" stroke={palette.violet[50]} strokeWidth="1.35" />
      </g>
      <Seal fill={orange} icon={ShieldCheck} x={258} y={146} />
    </>
  );
}

function Sync({ face, glass, orange }: Artwork) {
  return (
    <>
      {[0, 1].map(n => (
        <g key={n} transform={`translate(${114 + n * 157} ${168 - n * 51})`} stroke={palette.violet[100]} strokeWidth="2">
          {[0, 1, 2].map(row => (
            <g key={row} transform={`translate(0 ${-row * 34})`}>
              <path d="M-49-25V0a49 19 0 0 0 98 0v-25Z" fill={face} />
              <ellipse ry="19" rx="49" cy="-25" fill={glass} />
              <circle r="4" cx="-29" cy="0" fill={orange} stroke="none" />
            </g>
          ))}
        </g>
      ))}
      <path d="M120 43q22-42 90-20m-16-16 19 17-22 8M280 157q-25 43-91 35m15-14-20 14 18 14"
        stroke={palette.coral[300]} strokeWidth="7" fill="none" strokeLinecap="round" />
    </>
  );
}

function Screen({ face, glass, orange, type }: Artwork & { type: "api" | "review" | "harness" | "agent" | "mvp" }) {
  const icon = { api: PlugZap, review: GitPullRequest, harness: Settings2, agent: Mail, mvp: CalendarDays }[type];
  const budget = type === "mvp" || type === "agent";
  return (
    <>
      <g transform="matrix(.96 -.22 0 1 80 74)">
        <rect x="-10" y="-6" width="228" height="143" rx="8" fill={glass} stroke={palette.violet[100]} strokeWidth="2"/>
        <rect width="228" height="143" rx="8" fill={face} stroke={palette.violet[100]} strokeWidth="2"/>
        <path d="M0 22h228" stroke={palette.violet[100]} strokeWidth="2"/>
        {[0,1,2].map(n => <circle key={n} cx={14+n*10} cy="11" r="3" fill={n === 0 ? palette.coral[300] : palette.violet[100]} />)}
        {budget ? <>
          <Coins x="45" y="44" width="76" height="76" stroke={palette.violet[50]} strokeWidth="1.4" />
          <path d="M144 56h54m-54 21h29m-29 21h44" fill="none" stroke={palette.violet[100]} strokeWidth="6" />
        </> : type === "api" ? <>
          <CodeXml x="61" y="35" width="100" height="100" stroke={palette.violet[50]} strokeWidth="1.4" />
        </> : type === "review" ? <>
          {[0,1,2,3,4].map(n => <path key={n} d={`M${n * 8 + 22} ${43+n*19}h26m9 0h${n%2 ? 80 : 49}m10 0h20`}
            stroke={n === 1 ? palette.coral[300] : palette.violet[100]} strokeWidth="7" />)}
        </> : [0,1,2].map(n => <g key={n} transform={`translate(20 ${37 + n * 31})`}>
          <Check width="22" height="22" stroke={palette.coral[200]} strokeWidth="3" />
          <path d="M35 10h100" stroke={palette.violet[100]} strokeWidth="6" />
        </g>)}
      </g>
      <Seal fill={orange} icon={icon} x={278} y={139} />
    </>
  );
}

function Invoice({ orange, glass, face }: Artwork) {
  return (
    <>
      {[0, 1, 2].map(n => (
        <g key={n} transform={`matrix(.96 -.23 0 1 ${76 + n * 27} ${48 + n * 8})`}>
          <path d="M0 0h110l36 36v145H0z" fill={n === 2 ? face : glass} stroke={palette.violet[100]} strokeWidth="2" />
          <path d="M110 0v36h36" fill={glass} stroke={palette.violet[100]} strokeWidth="2" />
          {n === 2 && <>
            <path d="M17 23h41m-41 12h72" stroke={palette.violet[100]} strokeWidth="5" />
            <path d="M17 61h111M17 123h111" stroke={palette.violet[100]} />
            {[78, 94, 110].map(y => <path key={y} d={`M17 ${y}h48m28 0h35`} stroke={palette.violet[100]} strokeWidth="4" />)}
            <path d="M17 144h31m20 0h60" stroke={orange} strokeWidth="8" />
          </>}
        </g>
      ))}
      <Seal fill={orange} icon={Check} x={271} y={142} />
    </>
  );
}

const covers = {
  "/poradniki/koszt-obslugi-faktury": Invoice,
  "/poradniki/zwrot-z-automatyzacji": Savings,
  "/poradniki/ocena-agenta-ai": Agent,
  "/poradniki/synchronizacja-erp-crm": Sync,
  "/poradniki/api-czy-robot": (props: Artwork) => <Screen {...props} type="api" />,
  "/poradniki/kontrola-kodu-ai": (props: Artwork) => <Screen {...props} type="review" />,
  "/poradniki/harness-testowy": (props: Artwork) => <Screen {...props} type="harness" />,
  "/poradniki/ile-kosztuje-strona-internetowa": Website,
  "/poradniki/automatyzacja-w-malej-firmie": Report,
  "/poradniki/proof-of-concept-a-mvp": Prototype,
  "/poradniki/ile-kosztuje-agent-ai": (props: Artwork) => <Screen {...props} type="agent" />,
  "/poradniki/mvp-development-cost-poland": (props: Artwork) => <Screen {...props} type="mvp" />,
} satisfies Record<keyof GuideDictionary | "/poradniki/ile-kosztuje-agent-ai" | "/poradniki/mvp-development-cost-poland", unknown>;

export function GuideArt({ path }: { path: keyof typeof covers }) {
  return <Illustration id={path.slice("/poradniki/".length)} Art={covers[path]} />;
}
