import { Mail, Instagram, Facebook, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";
import SnowfallBackdrop from "./ui/SnowfallBackdrop";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-cream py-8">
      <SnowfallBackdrop compact />
      <div className="container relative z-10 mx-auto">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <Link
              to="/"
              aria-label="Pierniczki KiM – strona główna"
              className="shrink-0 text-foreground transition-opacity hover:opacity-85"
            >
              <BrandLogo variant="full" className="h-20 w-auto sm:h-24" />
            </Link>
            <div className="space-y-1.5">
              <h3 className="font-display text-2xl font-bold text-gingerbread-dark">
                PierniczkiKiM
              </h3>
              <p className="max-w-xs text-sm text-muted-foreground">
                Tworzymy wyjątkowe pierniczki, ręcznie zdobione lukrem królewskim.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 sm:gap-5 md:justify-end">
            <a
              href="mailto:kimdekoracje@wp.pl"
              className="transition-transform hover:scale-110"
              aria-label="Email"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm transition-all hover:shadow-md">
                <Mail size={22} className="text-gingerbread" />
              </div>
            </a>

            <a
              href="https://instagram.com/pierniczkikim"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform hover:scale-110"
              aria-label="Instagram"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm transition-all hover:shadow-md">
                <Instagram size={22} className="text-gingerbread" />
              </div>
            </a>

            <a
              href="tel:+48608814596"
              className="transition-transform hover:scale-110"
              aria-label="Telefon"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm transition-all hover:shadow-md">
                <Phone size={22} className="text-gingerbread" />
              </div>
            </a>

            <a
              href="https://facebook.com/pierniczkikim"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform hover:scale-110"
              aria-label="Facebook"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm transition-all hover:shadow-md">
                <Facebook size={22} className="text-gingerbread" />
              </div>
            </a>
          </div>
        </div>

        <div className="mt-6 border-t border-gingerbread/15 pt-4 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} PierniczkiKiM. Wszelkie prawa zastrzeżone.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;