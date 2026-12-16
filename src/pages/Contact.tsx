import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import {
  Mail,
  Instagram,
  Facebook,
  Phone,
  ChevronLeft,
  ClipboardList,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useInquiry } from "@/context/InquiryContext";
import CookieBackdrop from "@/components/ui/CookieBackdrop";

const Contact = () => {
  const { elementRef, isVisible } = useIntersectionObserver();
  const navigate = useNavigate();
  const { totalCount, setDrawerOpen } = useInquiry();

  useEffect(() => {
    document.title = "Kontakt – Pierniczki KiM";
  }, []);

  return (
    <div className="relative overflow-hidden pt-24 pb-28 md:pt-28">
      <CookieBackdrop variant="contact" />
      <div className="container relative z-10 mx-auto">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="mb-6 inline-flex items-center text-sm font-medium text-gingerbread transition-colors hover:text-gingerbread-dark"
        >
          <ChevronLeft size={18} />
          <span>Powrót na stronę główną</span>
        </button>

        <div
          ref={elementRef as React.RefObject<HTMLDivElement>}
          className={`mx-auto mb-10 max-w-2xl text-center transition-all duration-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h1 className="font-display text-4xl font-bold sm:text-5xl mb-3">
            Skontaktuj się
          </h1>
          <p className="text-muted-foreground text-pretty">
            Zamówienia przyjmujemy bezpośrednio — napisz wiadomość lub zadzwoń, aby ustalić
            termin i szczegóły.
          </p>
        </div>

        {totalCount > 0 && (
          <div className="mx-auto mb-8 flex max-w-4xl flex-col items-start justify-between gap-3 rounded-2xl border border-gingerbread/20 bg-cream/70 p-5 sm:flex-row sm:items-center">
            <p className="text-sm text-foreground">
              Masz na liście <strong>{totalCount} szt.</strong> wybranych pierniczków —
              skopiuj treść i wklej w wiadomość poniżej.
            </p>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gingerbread px-4 py-2.5 text-sm font-semibold text-white hover:bg-gingerbread-dark"
            >
              <ClipboardList size={16} />
              Otwórz listę ({totalCount})
            </button>
          </div>
        )}

        <div className="mx-auto max-w-4xl">
          <div className="grid gap-6 sm:grid-cols-2">
            <a
              href="mailto:kimdekoracje@wp.pl"
              className="group block rounded-2xl border border-gingerbread/10 bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gingerbread"
            >
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-cream">
                <Mail size={26} className="text-gingerbread" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Email</h3>
              <p className="mb-3 text-sm text-muted-foreground">Napisz do nas wiadomość</p>
              <span className="font-medium text-gingerbread transition-colors group-hover:text-gingerbread-dark">
                kimdekoracje@wp.pl
              </span>
            </a>

            <a
              href="https://instagram.com/pierniczkikim"
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl border border-gingerbread/10 bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gingerbread"
            >
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-cream">
                <Instagram size={26} className="text-gingerbread" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Instagram</h3>
              <p className="mb-3 text-sm text-muted-foreground">
                Napisz DM i zobacz najnowsze realizacje
              </p>
              <span className="font-medium text-gingerbread transition-colors group-hover:text-gingerbread-dark">
                @pierniczkikim
              </span>
            </a>

            <a
              href="tel:+48608814596"
              className="group block rounded-2xl border border-gingerbread/10 bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gingerbread"
            >
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-cream">
                <Phone size={26} className="text-gingerbread" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Telefon</h3>
              <p className="mb-3 text-sm text-muted-foreground">Zadzwoń bezpośrednio</p>
              <span className="font-medium text-gingerbread transition-colors group-hover:text-gingerbread-dark">
                +48 608 814 596
              </span>
            </a>

            <a
              href="https://facebook.com/pierniczkikim"
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl border border-gingerbread/10 bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gingerbread"
            >
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-cream">
                <Facebook size={26} className="text-gingerbread" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Facebook</h3>
              <p className="mb-3 text-sm text-muted-foreground">Dołącz do społeczności</p>
              <span className="font-medium text-gingerbread transition-colors group-hover:text-gingerbread-dark">
                pierniczkikim
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;