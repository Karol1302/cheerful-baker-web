import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { ClipboardList } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { useInquiry } from "@/context/InquiryContext";

const links = [
  { to: "/", label: "Strona główna", desktopOnly: true },
  { to: "/sets", label: "Oferta" },
  { to: "/gallery", label: "Galeria", desktopOnly: true },
  { to: "/contact", label: "Kontakt" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const { totalCount, setDrawerOpen } = useInquiry();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 py-2 transition-[background-color,backdrop-filter,box-shadow] duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-white/90 backdrop-blur-sm shadow-sm md:bg-transparent md:bg-gradient-to-b md:from-white/80 md:via-white/45 md:to-transparent md:backdrop-blur-none md:shadow-none"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between gap-2">
        <NavLink
          to="/"
          aria-label="Pierniczki KiM – strona główna"
          className="flex shrink-0 items-center text-foreground transition-opacity hover:opacity-85"
        >
          <BrandLogo
            variant="horizontal"
            className="h-10 w-auto max-md:max-w-[46vw] md:h-12"
          />
        </NavLink>

        <nav aria-label="Menu główne" className="flex items-center gap-1 md:gap-7">
          {links.map(({ to, label, desktopOnly }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `${
                  desktopOnly ? "hidden md:inline-flex" : "inline-flex"
                } items-center whitespace-nowrap font-medium transition-colors hover:text-gingerbread focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gingerbread max-md:min-h-11 max-md:rounded-md max-md:px-2.5 max-md:text-sm md:relative md:py-1 md:after:absolute md:after:bottom-0 md:after:left-0 md:after:h-0.5 md:after:w-0 md:after:bg-gingerbread md:after:transition-all md:hover:after:w-full ${
                  isActive
                    ? "text-gingerbread max-md:bg-cream max-md:text-gingerbread-dark md:after:w-full"
                    : "text-foreground"
                }`
              }
            >
              {label}
            </NavLink>
          ))}

          {totalCount > 0 && (
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-gingerbread px-3.5 py-1.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-gingerbread-dark hover:shadow"
              aria-label={`Otwórz listę zapytania ofertowego (${totalCount})`}
            >
              <ClipboardList size={16} />
              <span>Zapytanie</span>
              <span className="rounded-full bg-white px-1.5 py-0.2 text-xs font-bold text-gingerbread-dark">
                {totalCount}
              </span>
            </button>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;