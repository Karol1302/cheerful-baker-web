type CookieShape = "house" | "tree" | "heart" | "ornament" | "star" | "gingerbread";

interface Placement {
  shape: CookieShape;
  filled?: boolean;
  toneClass: string;
  positionClass: string;
  width: string;
  baseRotate: number;
  drift: "a" | "b" | "c";
  reverse?: boolean;
  delay?: string;
}

interface CookieBackdropProps {
  variant?: "offer" | "features" | "social" | "contact";
}

// Nieregularne, organiczne rozrzucenie bez sztywnych rzędów/kolumn (kolizje <= 10%)
const PLACEMENTS: Record<NonNullable<CookieBackdropProps["variant"]>, Placement[]> = {
  offer: [
    {
      shape: "house",
      filled: true,
      toneClass: "text-gingerbread opacity-[0.10]",
      positionClass: "-top-[4%] -left-[6%] sm:-left-[3%]",
      width: "clamp(10rem, 18vw, 17rem)",
      baseRotate: -29,
      drift: "a",
    },
    {
      shape: "star",
      filled: false,
      toneClass: "text-gingerbread-dark opacity-[0.12]",
      positionClass: "top-[6%] left-[21%] hidden md:block",
      width: "clamp(8rem, 12vw, 11.5rem)",
      baseRotate: 34,
      drift: "c",
      delay: "-1.7s",
    },
    {
      shape: "heart",
      filled: true,
      toneClass: "text-[#C68B64] opacity-[0.095]",
      positionClass: "top-[1%] left-[61%] hidden sm:block",
      width: "clamp(8.5rem, 13vw, 12.5rem)",
      baseRotate: -16,
      drift: "b",
      delay: "-3.1s",
    },
    {
      shape: "ornament",
      filled: false,
      toneClass: "text-[#D9A254] opacity-[0.13]",
      positionClass: "top-[12%] -right-[5%] sm:-right-[2%]",
      width: "clamp(10rem, 17vw, 16rem)",
      baseRotate: 24,
      drift: "b",
      reverse: true,
      delay: "-0.8s",
    },
    {
      shape: "heart",
      filled: false,
      toneClass: "text-gingerbread opacity-[0.12]",
      positionClass: "top-[37%] left-[4%] sm:left-[7%]",
      width: "clamp(9.5rem, 15vw, 14rem)",
      baseRotate: 36,
      drift: "c",
      delay: "-2.6s",
    },
    {
      shape: "tree",
      filled: true,
      toneClass: "text-gingerbread-light opacity-[0.10]",
      positionClass: "top-[44%] left-[48%] hidden md:block",
      width: "clamp(9rem, 14.5vw, 13.5rem)",
      baseRotate: -21,
      drift: "a",
      delay: "-4.2s",
    },
    {
      shape: "star",
      filled: true,
      toneClass: "text-[#D9A254] opacity-[0.105]",
      positionClass: "top-[49%] right-[4%] sm:right-[7%]",
      width: "clamp(9.5rem, 15.5vw, 14.5rem)",
      baseRotate: -37,
      drift: "a",
      reverse: true,
      delay: "-1.9s",
    },
    {
      shape: "ornament",
      filled: true,
      toneClass: "text-gingerbread opacity-[0.095]",
      positionClass: "-bottom-[4%] -left-[4%] sm:left-[1%]",
      width: "clamp(10rem, 17vw, 16rem)",
      baseRotate: 17,
      drift: "b",
      delay: "-3.6s",
    },
    {
      shape: "gingerbread",
      filled: true,
      toneClass: "text-[#C68B64] opacity-[0.10]",
      positionClass: "bottom-[5%] left-[29%] hidden sm:block",
      width: "clamp(8.5rem, 13vw, 12.5rem)",
      baseRotate: -33,
      drift: "c",
      reverse: true,
      delay: "-5.1s",
    },
    {
      shape: "house",
      filled: false,
      toneClass: "text-gingerbread-dark opacity-[0.115]",
      positionClass: "-bottom-[3%] right-[12%] sm:right-[15%]",
      width: "clamp(9.5rem, 15.5vw, 14.5rem)",
      baseRotate: 28,
      drift: "a",
      delay: "-2.3s",
    },
  ],

  features: [
    {
      shape: "ornament",
      filled: true,
      toneClass: "text-gingerbread opacity-[0.10]",
      positionClass: "-top-[7%] -left-[5%] sm:-left-[2%]",
      width: "clamp(9.5rem, 16vw, 15rem)",
      baseRotate: -31,
      drift: "a",
    },
    {
      shape: "star",
      filled: false,
      toneClass: "text-gingerbread-dark opacity-[0.12]",
      positionClass: "top-[9%] left-[19%] hidden md:block",
      width: "clamp(7.5rem, 11.5vw, 11rem)",
      baseRotate: 37,
      drift: "c",
      delay: "-1.9s",
    },
    {
      shape: "tree",
      filled: true,
      toneClass: "text-[#D9A254] opacity-[0.10]",
      positionClass: "-top-[4%] left-[58%] hidden sm:block",
      width: "clamp(8.5rem, 13vw, 12.5rem)",
      baseRotate: 19,
      drift: "b",
      delay: "-3.4s",
    },
    {
      shape: "star",
      filled: false,
      toneClass: "text-gingerbread opacity-[0.12]",
      positionClass: "top-[6%] -right-[5%] sm:right-[1%]",
      width: "clamp(9rem, 15vw, 14rem)",
      baseRotate: -27,
      drift: "b",
      reverse: true,
      delay: "-1.1s",
    },
    {
      shape: "house",
      filled: false,
      toneClass: "text-gingerbread-dark opacity-[0.11]",
      positionClass: "top-[42%] left-[5%] hidden lg:block",
      width: "clamp(8.5rem, 13vw, 12rem)",
      baseRotate: 25,
      drift: "c",
      delay: "-4.3s",
    },
    {
      shape: "heart",
      filled: true,
      toneClass: "text-[#C68B64] opacity-[0.10]",
      positionClass: "-bottom-[7%] left-[12%] sm:left-[16%]",
      width: "clamp(9.5rem, 15.5vw, 14.5rem)",
      baseRotate: 33,
      drift: "a",
      reverse: true,
      delay: "-2.5s",
    },
    {
      shape: "gingerbread",
      filled: true,
      toneClass: "text-gingerbread-light opacity-[0.10]",
      positionClass: "bottom-[8%] left-[44%] hidden md:block",
      width: "clamp(8rem, 12vw, 11.5rem)",
      baseRotate: -18,
      drift: "c",
      delay: "-5.0s",
    },
    {
      shape: "tree",
      filled: false,
      toneClass: "text-gingerbread opacity-[0.115]",
      positionClass: "-bottom-[6%] right-[4%] sm:right-[8%]",
      width: "clamp(9.5rem, 16vw, 15rem)",
      baseRotate: -35,
      drift: "a",
      reverse: true,
      delay: "-3.7s",
    },
  ],

  social: [
    {
      shape: "star",
      filled: true,
      toneClass: "text-[#D9A254] opacity-[0.11]",
      positionClass: "-top-[12%] -left-[4%] sm:left-[2%]",
      width: "clamp(8.5rem, 14vw, 13rem)",
      baseRotate: -28,
      drift: "a",
    },
    {
      shape: "heart",
      filled: false,
      toneClass: "text-gingerbread-dark opacity-[0.115]",
      positionClass: "top-[10%] left-[23%] hidden md:block",
      width: "clamp(7rem, 10vw, 9.5rem)",
      baseRotate: 35,
      drift: "c",
      delay: "-1.8s",
    },
    {
      shape: "heart",
      filled: true,
      toneClass: "text-[#C68B64] opacity-[0.10]",
      positionClass: "-top-[8%] right-[16%] hidden sm:block",
      width: "clamp(7.5rem, 11.5vw, 10.5rem)",
      baseRotate: -19,
      drift: "b",
      delay: "-2.9s",
    },
    {
      shape: "ornament",
      filled: false,
      toneClass: "text-gingerbread opacity-[0.115]",
      positionClass: "-bottom-[14%] left-[14%]",
      width: "clamp(8rem, 12.5vw, 11.5rem)",
      baseRotate: 23,
      drift: "b",
      reverse: true,
      delay: "-4.1s",
    },
    {
      shape: "tree",
      filled: true,
      toneClass: "text-gingerbread-light opacity-[0.10]",
      positionClass: "bottom-[4%] -right-[4%] sm:right-[2%]",
      width: "clamp(8.5rem, 14vw, 13rem)",
      baseRotate: -34,
      drift: "a",
      reverse: true,
      delay: "-2.2s",
    },
  ],

  contact: [
    {
      shape: "heart",
      filled: true,
      toneClass: "text-gingerbread opacity-[0.10]",
      positionClass: "top-[5%] -left-[6%] sm:-left-[2%]",
      width: "clamp(9rem, 15.5vw, 14.5rem)",
      baseRotate: -26,
      drift: "a",
    },
    {
      shape: "star",
      filled: true,
      toneClass: "text-[#D9A254] opacity-[0.115]",
      positionClass: "top-[10%] right-[14%] hidden md:block",
      width: "clamp(7.5rem, 11vw, 10.5rem)",
      baseRotate: 36,
      drift: "c",
      delay: "-1.8s",
    },
    {
      shape: "ornament",
      filled: false,
      toneClass: "text-gingerbread-dark opacity-[0.11]",
      positionClass: "top-[38%] -right-[5%] sm:right-[1%]",
      width: "clamp(9rem, 14.5vw, 13.5rem)",
      baseRotate: -29,
      drift: "b",
      delay: "-3.1s",
    },
    {
      shape: "star",
      filled: false,
      toneClass: "text-gingerbread opacity-[0.115]",
      positionClass: "top-[48%] left-[5%] hidden lg:block",
      width: "clamp(8rem, 12vw, 11.5rem)",
      baseRotate: 27,
      drift: "a",
      reverse: true,
      delay: "-4.2s",
    },
    {
      shape: "house",
      filled: false,
      toneClass: "text-gingerbread-dark opacity-[0.11]",
      positionClass: "-bottom-[5%] left-[18%]",
      width: "clamp(9rem, 15vw, 14rem)",
      baseRotate: 19,
      drift: "c",
      delay: "-1.4s",
    },
    {
      shape: "tree",
      filled: true,
      toneClass: "text-[#C68B64] opacity-[0.10]",
      positionClass: "-bottom-[6%] right-[6%] sm:right-[10%]",
      width: "clamp(9rem, 15.5vw, 14.5rem)",
      baseRotate: -31,
      drift: "b",
      reverse: true,
      delay: "-4.6s",
    },
  ],
};

function renderCookieShape(shape: CookieShape, filled = false) {
  const icingStroke = filled ? "#FFFFFF" : "currentColor";

  switch (shape) {
    case "house":
      return (
        <svg viewBox="0 0 120 120" fill="none" className="h-auto w-full">
          {/* Jednolita sylwetka domku bez przecięć między ścianą a dachem */}
          <path
            d="M60 20L98 55C101 58 98 65 91 64L90 64V96H30V64L29 64C22 65 19 58 22 55L60 20ZM76 34V21C76 18 87 18 87 21V44"
            fill={filled ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M28 63L60 34L92 63M51 58V48C51 42 69 42 69 48V58H51ZM60 44V58M51 52H69M31 66Q45 73 60 66Q75 73 89 66M65 96V76C65 70 81 70 81 76V96M38 90V78C38 73 51 73 51 78V90H38Z"
            stroke={icingStroke}
            strokeWidth={filled ? "2.3" : "1.8"}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "tree":
      return (
        <svg viewBox="0 0 120 120" fill="none" className="h-auto w-full">
          {/* Jedna ciągła sylwetka choinki z pniem – pień wychodzi płynnie z dolnej linii bez nachodzenia */}
          <path
            d="M60 12L79 37H69L88 61H75L96 87C86 90 76 91.5 68 92V106H52V92C44 91.5 34 90 24 87L45 61H32L51 37H41L60 12Z"
            fill={filled ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M44 48Q60 54 76 48M35 72Q60 79 85 72"
            stroke={icingStroke}
            strokeWidth={filled ? "2.3" : "1.8"}
            strokeLinecap="round"
          />
          <circle cx="60" cy="29" r="2.2" fill={icingStroke} />
          <circle cx="55" cy="61" r="2.2" fill={icingStroke} />
          <circle cx="66" cy="63" r="2.2" fill={icingStroke} />
        </svg>
      );

    case "heart":
      return (
        <svg viewBox="0 0 120 120" fill="none" className="h-auto w-full">
          <path
            d="M60 100C60 100 18 74 18 44C18 28 31 18 44 18C52 18 57 23 60 29C63 23 68 18 76 18C89 18 102 28 102 44C102 74 60 100 60 100Z"
            fill={filled ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M60 40V74M45 48L75 66M75 48L45 66"
            stroke={icingStroke}
            strokeWidth={filled ? "2.4" : "1.8"}
            strokeLinecap="round"
          />
          <circle cx="60" cy="33" r="2.1" fill={icingStroke} />
          <circle cx="34" cy="40" r="2.1" fill={icingStroke} />
          <circle cx="86" cy="40" r="2.1" fill={icingStroke} />
          <circle cx="60" cy="83" r="2.1" fill={icingStroke} />
        </svg>
      );

    case "ornament":
      return (
        <svg viewBox="0 0 120 120" fill="none" className="h-auto w-full">
          <path
            d="M52 24V14H68V24"
            fill={filled ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="60"
            cy="63"
            r="39"
            fill={filled ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2.4"
          />
          <path
            d="M60 36V90M36 49L84 77M84 49L36 77M54 42L60 47L66 42M54 84L60 79L66 84"
            stroke={icingStroke}
            strokeWidth={filled ? "2.4" : "1.8"}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "star":
      return (
        <svg viewBox="0 0 120 120" fill="none" className="h-auto w-full">
          <path
            d="M60 12L72 38L100 36L83 60L100 84L72 82L60 108L48 82L20 84L37 60L20 36L48 38Z"
            fill={filled ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M60 33L67 48L83 47L73 60L83 73L67 72L60 87L53 72L37 73L47 60L37 47L53 48Z"
            stroke={icingStroke}
            strokeWidth={filled ? "2.2" : "1.7"}
            strokeLinejoin="round"
          />
          <circle cx="60" cy="60" r="2.8" fill={icingStroke} />
        </svg>
      );

    case "gingerbread":
      return (
        <svg viewBox="0 0 120 120" fill="none" className="h-auto w-full">
          {/* Symetryczna główka z dopasowaną czapeczką Mikołaja i pomponem bez przesunięcia */}
          <path
            d="M42 35C44 21 53 15 62 16C71 17 77 22 79 30L84 31C87 32 87 35 84 36L79 36C79 44 76 50 70 54L89 58C95 60 95 70 88 71L74 71L80 96C81 103 70 105 67 98L60 83L53 98C50 105 39 103 40 96L46 71L32 71C25 70 25 60 31 58L50 54C44 50 41 44 41 37Z"
            fill={filled ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Równy mankiet czapeczki dopasowany do szerokości główki x=39..81 */}
          <rect
            x="39"
            y="31"
            width="42"
            height="7"
            rx="3.5"
            fill={filled ? "#FFFFFF" : "none"}
            stroke="currentColor"
            strokeWidth="2.1"
          />
          {/* Pompon na końcu czapki */}
          <circle
            cx="87"
            cy="34"
            r="4.5"
            fill={filled ? "#FFFFFF" : "none"}
            stroke="currentColor"
            strokeWidth="2.1"
          />
          {/* Buzia i szlaczki lukru */}
          <circle cx="54" cy="44" r="2" fill={icingStroke} />
          <circle cx="66" cy="44" r="2" fill={icingStroke} />
          <path
            d="M54 49Q60 53 66 49M48 79Q60 74 72 79"
            stroke={icingStroke}
            strokeWidth={filled ? "2.2" : "1.7"}
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

const DRIFT_CLASSES: Record<Placement["drift"], string> = {
  a: "animate-cookie-drift-a",
  b: "animate-cookie-drift-b",
  c: "animate-cookie-drift-c",
};

const CookieBackdrop = ({ variant = "offer" }: CookieBackdropProps) => {
  const items = PLACEMENTS[variant];

  return (
    <div
      aria-hidden="true"
      data-cookie-backdrop={variant}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      style={{
        WebkitMaskImage:
          "linear-gradient(180deg, transparent 0%, #000 8%, #000 92%, transparent 100%)",
        maskImage:
          "linear-gradient(180deg, transparent 0%, #000 8%, #000 92%, transparent 100%)",
      }}
    >
      {items.map((item, idx) => (
        <div
          key={`${item.shape}-${idx}`}
          data-cookie-shape={item.shape}
          className={`absolute ${item.positionClass} ${item.toneClass}`}
          style={{
            width: item.width,
            transform: `rotate(${item.baseRotate}deg)`,
          }}
        >
          <div
            className={`${DRIFT_CLASSES[item.drift]} will-change-transform`}
            style={{
              animationDelay: item.delay,
              animationDirection: item.reverse ? "reverse" : undefined,
            }}
          >
            {renderCookieShape(item.shape, item.filled)}
          </div>
        </div>
      ))}
    </div>
  );
};

export default CookieBackdrop;