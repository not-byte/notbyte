import { brand } from "@/lib/constants/brand";
import styles from "./demo.module.css";

type Props = {
  stage: number;
  running: boolean;
  stepMs: number;
};

const track = "M0 24 C25 24 30 12 50 24 S75 24 100 24";

export default function Signal({ stage, running, stepMs }: Props) {
  return (
    <svg
      aria-hidden="true"
      className={styles.signal}
      viewBox="0 0 300 48"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <linearGradient id="demo-signal">
          <stop stopColor={brand.royal} />
          <stop offset="0.5" stopColor={brand.indian} />
          <stop offset="1" stopColor={brand.coral} />
        </linearGradient>
      </defs>
      {[0, 1, 2].map((index) => (
        <g key={index} transform={`translate(${index * 100} 0)`}>
          <path
            d="M0 24 C30 24 31 49 50 24 S70 24 100 24"
            stroke="currentColor"
            strokeOpacity="0.48"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <path d={track} stroke="currentColor" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          {(index < stage || (index === stage && running)) && (
            <path
              d={track}
              stroke="url(#demo-signal)"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
              className={index === stage ? styles.advance : undefined}
              style={{ animationDuration: `${stepMs}ms` }}
            />
          )}
        </g>
      ))}
    </svg>
  );
}
