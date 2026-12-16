interface Flake {
  left: string;
  size: number;
  duration: string;
  compactDuration: string;
  delay: string;
  alt?: boolean;
  crystal?: boolean;
  opacity: string;
}

interface SnowfallBackdropProps {
  compact?: boolean;
}

// Gęsty, równomierny opad śniegu z subtelnym piernikowym obrysem zapewniającym widoczność na jasnym kremowym tle
const FLAKES: Flake[] = [
  { left: "2%", size: 15, duration: "8.2s", compactDuration: "5.4s", delay: "-0.8s", crystal: true, opacity: "opacity-90" },
  { left: "4%", size: 7, duration: "7.0s", compactDuration: "4.8s", delay: "-4.1s", alt: true, opacity: "opacity-85" },
  { left: "6%", size: 9, duration: "9.6s", compactDuration: "6.2s", delay: "-6.9s", opacity: "opacity-85" },
  { left: "8%", size: 18, duration: "9.0s", compactDuration: "5.9s", delay: "-2.3s", crystal: true, alt: true, opacity: "opacity-90" },
  { left: "10%", size: 6, duration: "6.5s", compactDuration: "4.4s", delay: "-4.7s", opacity: "opacity-85" },
  { left: "12%", size: 13, duration: "8.0s", compactDuration: "5.2s", delay: "-1.1s", crystal: true, opacity: "opacity-85" },
  { left: "14%", size: 8, duration: "8.8s", compactDuration: "5.8s", delay: "-5.9s", alt: true, opacity: "opacity-90" },
  { left: "16%", size: 7, duration: "7.2s", compactDuration: "4.9s", delay: "-3.1s", opacity: "opacity-85" },
  { left: "18%", size: 18, duration: "9.9s", compactDuration: "6.4s", delay: "-7.6s", crystal: true, alt: true, opacity: "opacity-90" },
  { left: "20%", size: 6, duration: "7.6s", compactDuration: "5.0s", delay: "-0.4s", opacity: "opacity-85" },
  { left: "22%", size: 10, duration: "9.2s", compactDuration: "6.0s", delay: "-3.7s", alt: true, opacity: "opacity-85" },
  { left: "24%", size: 14, duration: "8.1s", compactDuration: "5.3s", delay: "-6.2s", crystal: true, opacity: "opacity-90" },
  { left: "26%", size: 7, duration: "6.8s", compactDuration: "4.5s", delay: "-1.9s", alt: true, opacity: "opacity-85" },
  { left: "28%", size: 16, duration: "9.5s", compactDuration: "6.1s", delay: "-5.1s", crystal: true, opacity: "opacity-90" },
  { left: "30%", size: 6, duration: "7.8s", compactDuration: "5.1s", delay: "-1.4s", alt: true, opacity: "opacity-85" },
  { left: "32%", size: 9, duration: "7.1s", compactDuration: "4.7s", delay: "-5.4s", opacity: "opacity-90" },
  { left: "34%", size: 13, duration: "8.7s", compactDuration: "5.7s", delay: "-2.8s", crystal: true, alt: true, opacity: "opacity-85" },
  { left: "36%", size: 7, duration: "6.6s", compactDuration: "4.4s", delay: "-4.2s", opacity: "opacity-85" },
  { left: "38%", size: 17, duration: "10.0s", compactDuration: "6.5s", delay: "-7.3s", crystal: true, opacity: "opacity-90" },
  { left: "40%", size: 8, duration: "7.5s", compactDuration: "5.0s", delay: "-0.9s", alt: true, opacity: "opacity-85" },
  { left: "42%", size: 6, duration: "7.3s", compactDuration: "4.8s", delay: "-4.5s", opacity: "opacity-85" },
  { left: "44%", size: 15, duration: "8.9s", compactDuration: "5.8s", delay: "-2.1s", crystal: true, alt: true, opacity: "opacity-90" },
  { left: "46%", size: 9, duration: "7.9s", compactDuration: "5.2s", delay: "-6.0s", opacity: "opacity-85" },
  { left: "48%", size: 7, duration: "6.9s", compactDuration: "4.6s", delay: "-3.4s", alt: true, opacity: "opacity-85" },
  { left: "50%", size: 14, duration: "8.4s", compactDuration: "5.5s", delay: "-5.6s", crystal: true, opacity: "opacity-90" },
  { left: "52%", size: 6, duration: "7.4s", compactDuration: "4.9s", delay: "-1.0s", alt: true, opacity: "opacity-85" },
  { left: "54%", size: 18, duration: "9.7s", compactDuration: "6.3s", delay: "-3.9s", crystal: true, opacity: "opacity-90" },
  { left: "56%", size: 8, duration: "7.2s", compactDuration: "4.8s", delay: "-7.1s", alt: true, opacity: "opacity-90" },
  { left: "58%", size: 7, duration: "8.8s", compactDuration: "5.7s", delay: "-2.5s", opacity: "opacity-85" },
  { left: "60%", size: 16, duration: "9.3s", compactDuration: "6.0s", delay: "-4.9s", crystal: true, alt: true, opacity: "opacity-90" },
  { left: "62%", size: 6, duration: "6.8s", compactDuration: "4.5s", delay: "-0.6s", opacity: "opacity-85" },
  { left: "64%", size: 10, duration: "8.0s", compactDuration: "5.3s", delay: "-6.6s", alt: true, opacity: "opacity-85" },
  { left: "66%", size: 13, duration: "8.5s", compactDuration: "5.6s", delay: "-3.0s", crystal: true, opacity: "opacity-90" },
  { left: "68%", size: 7, duration: "6.4s", compactDuration: "4.3s", delay: "-5.2s", alt: true, opacity: "opacity-85" },
  { left: "70%", size: 17, duration: "9.6s", compactDuration: "6.2s", delay: "-1.6s", crystal: true, opacity: "opacity-90" },
  { left: "72%", size: 8, duration: "7.7s", compactDuration: "5.1s", delay: "-4.0s", alt: true, opacity: "opacity-85" },
  { left: "74%", size: 6, duration: "7.2s", compactDuration: "4.8s", delay: "-7.5s", opacity: "opacity-85" },
  { left: "76%", size: 15, duration: "9.1s", compactDuration: "5.9s", delay: "-1.9s", crystal: true, alt: true, opacity: "opacity-90" },
  { left: "78%", size: 9, duration: "8.2s", compactDuration: "5.4s", delay: "-4.6s", opacity: "opacity-90" },
  { left: "80%", size: 7, duration: "6.7s", compactDuration: "4.5s", delay: "-6.4s", alt: true, opacity: "opacity-85" },
  { left: "82%", size: 14, duration: "8.6s", compactDuration: "5.6s", delay: "-1.2s", crystal: true, opacity: "opacity-90" },
  { left: "84%", size: 6, duration: "7.8s", compactDuration: "5.1s", delay: "-3.3s", alt: true, opacity: "opacity-85" },
  { left: "86%", size: 18, duration: "9.9s", compactDuration: "6.4s", delay: "-5.8s", crystal: true, alt: true, opacity: "opacity-90" },
  { left: "88%", size: 8, duration: "7.0s", compactDuration: "4.7s", delay: "-0.3s", opacity: "opacity-85" },
  { left: "90%", size: 7, duration: "8.3s", compactDuration: "5.4s", delay: "-3.6s", alt: true, opacity: "opacity-85" },
  { left: "92%", size: 16, duration: "9.2s", compactDuration: "6.0s", delay: "-7.0s", crystal: true, opacity: "opacity-90" },
  { left: "94%", size: 9, duration: "7.4s", compactDuration: "4.9s", delay: "-2.2s", alt: true, opacity: "opacity-90" },
  { left: "96%", size: 13, duration: "8.1s", compactDuration: "5.3s", delay: "-5.0s", crystal: true, opacity: "opacity-85" },
  { left: "98%", size: 7, duration: "7.1s", compactDuration: "4.7s", delay: "-1.7s", alt: true, opacity: "opacity-85" },
  { left: "11%", size: 8, duration: "9.4s", compactDuration: "6.1s", delay: "-8.0s", alt: true, opacity: "opacity-85" },
  { left: "35%", size: 7, duration: "8.4s", compactDuration: "5.5s", delay: "-6.8s", opacity: "opacity-85" },
  { left: "59%", size: 9, duration: "9.3s", compactDuration: "6.0s", delay: "-7.9s", alt: true, opacity: "opacity-85" },
  { left: "79%", size: 7, duration: "8.6s", compactDuration: "5.6s", delay: "-5.5s", opacity: "opacity-85" },
  { left: "91%", size: 6, duration: "8.0s", compactDuration: "5.2s", delay: "-6.1s", alt: true, opacity: "opacity-85" },
];

const FLAKE_PATH =
  "M12 2V22M3.34 7L20.66 17M20.66 7L3.34 17M9.5 4.5L12 7L14.5 4.5M9.5 19.5L12 17L14.5 19.5M4.5 10.5L7.5 9.5L6.5 6.5M17.5 17.5L16.5 14.5L19.5 13.5M19.5 10.5L16.5 9.5L17.5 6.5M6.5 17.5L7.5 14.5L4.5 13.5";

const SnowfallBackdrop = ({ compact = false }: SnowfallBackdropProps) => {
  return (
    <div
      aria-hidden="true"
      data-snow-backdrop="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {FLAKES.map((flake, idx) => {
        const animClass = compact
          ? flake.alt
            ? "animate-snow-fall-compact-alt"
            : "animate-snow-fall-compact"
          : flake.alt
            ? "animate-snow-fall-alt"
            : "animate-snow-fall";

        return (
          <div
            key={idx}
            data-snowflake="true"
            className={`absolute top-0 ${animClass} ${flake.opacity} will-change-transform`}
            style={{
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              animationDuration: compact ? flake.compactDuration : flake.duration,
              animationDelay: flake.delay,
            }}
          >
            {flake.crystal ? (
              <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
                {/* Ciepły, delikatny obrys pod białym płatkiem, aby był dobrze widoczny na kremowym tle */}
                <path
                  d={FLAKE_PATH}
                  stroke="#A8795B"
                  strokeOpacity="0.48"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={FLAKE_PATH}
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <span className="block h-full w-full rounded-full border border-[#A8795B]/40 bg-white shadow-[0_1px_4px_rgba(125,84,57,0.35)]" />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default SnowfallBackdrop;
