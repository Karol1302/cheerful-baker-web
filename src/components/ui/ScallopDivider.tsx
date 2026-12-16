interface ScallopDividerProps {
  fillClassName?: string;
  bgClassName?: string;
  flip?: boolean;
  className?: string;
}

const ScallopDivider = ({
  fillClassName = "fill-cream",
  bgClassName = "bg-transparent",
  flip = false,
  className = "",
}: ScallopDividerProps) => {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none select-none ${bgClassName} ${
        flip ? "rotate-180" : ""
      } ${className}`}
    >
      <svg
        viewBox="0 0 1200 32"
        preserveAspectRatio="none"
        className={`block h-5 w-full sm:h-7 ${fillClassName}`}
      >
        <path d="M0,0 C30,32 70,32 100,0 C130,32 170,32 200,0 C230,32 270,32 300,0 C330,32 370,32 400,0 C430,32 470,32 500,0 C530,32 570,32 600,0 C630,32 670,32 700,0 C730,32 770,32 800,0 C830,32 870,32 900,0 C930,32 970,32 1000,0 C1030,32 1070,32 1100,0 C1130,32 1170,32 1200,0 L1200,32 L0,32 Z" />
      </svg>
    </div>
  );
};

export default ScallopDivider;