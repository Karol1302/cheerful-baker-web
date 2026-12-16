import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDownCircle, Gift, Image as ImageIcon } from "lucide-react";
import { getHeroSlideshowConfig } from "@/utils/configLoader";
import { getAssetUrl } from "@/utils/url";

interface HeroSectionProps {
  title: string;
  subtitle: string;
}

const HeroSection = ({ title, subtitle }: HeroSectionProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { images, transitionTime } = getHeroSlideshowConfig();

  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, transitionTime || 10000);

    return () => clearInterval(interval);
  }, [images.length, transitionTime]);

  const scrollToContent = () => {
    const contentSection = document.getElementById("content");
    if (contentSection) {
      contentSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const resolveHeroSrc = (img: string) => {
    if (img === "/hero/hero1.jpg") {
      return getAssetUrl("hero/hero1.webp");
    }
    return getAssetUrl(img);
  };

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      {/* Pełnoekranowe zdjęcia w tle */}
      {images.map((img, index) => (
        <div
          key={img + index}
          className={`absolute inset-0 transition-opacity [transition-duration:2000ms] ease-in-out ${
            currentImageIndex === index ? "opacity-100" : "opacity-0"
          }`}
          style={{ zIndex: currentImageIndex === index ? 1 : 0 }}
        >
          <img
            src={resolveHeroSrc(img)}
            alt="Ręcznie dekorowane pierniczki Pierniczki KiM"
            {...(index === 0 ? ({ fetchpriority: "high" } as Record<string, string>) : {})}
            className="h-full w-full object-cover animate-hero-bg-settle"
          />
          {/* Miękkie, promieniste rozjaśnienie głównie pod tekstem – pierniczki na brzegach zostają wyraźne */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,252,248,0.88)_0%,rgba(255,252,248,0.68)_48%,rgba(255,252,248,0.38)_100%)]"
          />
        </div>
      ))}

      {/* Treść Hero z kaskadowym płynnym wejściem */}
      <div className="container relative z-10 mx-auto px-4 pt-16 text-center">
        <div className="mx-auto max-w-3xl space-y-6">
          <h1
            className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-6xl text-balance animate-hero-reveal drop-shadow-[0_1px_10px_rgba(255,255,255,0.8)]"
          >
            {title}
          </h1>

          <p
            className="mx-auto max-w-xl text-base font-medium text-foreground/90 sm:text-xl text-pretty animate-hero-reveal"
            style={{ animationDelay: "140ms" }}
          >
            {subtitle}
          </p>

          <div
            className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row sm:gap-4 animate-hero-reveal"
            style={{ animationDelay: "260ms" }}
          >
            <Link
              to="/sets"
              className="inline-flex w-full max-w-[230px] items-center justify-center gap-2 rounded-full bg-gingerbread px-6 py-3.5 text-base font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-gingerbread-dark hover:shadow-lg sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gingerbread"
            >
              <Gift className="h-5 w-5" aria-hidden="true" />
              Sprawdź ofertę
            </Link>

            <Link
              to="/gallery"
              className="inline-flex w-full max-w-[230px] items-center justify-center gap-2 rounded-full border border-gingerbread/40 bg-white/85 px-6 py-3.5 text-base font-semibold text-gingerbread-dark shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gingerbread"
            >
              <ImageIcon className="h-5 w-5" aria-hidden="true" />
              Zobacz galerię
            </Link>
          </div>
        </div>
      </div>

      {/* Strzałka w dół */}
      <div className="pointer-events-none absolute inset-x-0 bottom-8 z-10 flex justify-center">
        <button
          type="button"
          onClick={scrollToContent}
          className="pointer-events-auto flex items-center justify-center text-gingerbread-dark/80 transition-colors hover:text-gingerbread animate-float focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gingerbread"
          aria-label="Przewiń w dół"
        >
          <ArrowDownCircle size={36} />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;