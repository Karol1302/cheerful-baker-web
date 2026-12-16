import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SetThumbnail from "@/components/ui/SetThumbnail";
import { useInquiry } from "@/context/InquiryContext";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Info,
  Instagram,
  Mail,
  MessageCircle,
  Minus,
  Plus,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

export const InquiryDrawer = () => {
  const {
    items,
    details,
    isDrawerOpen,
    setDrawerOpen,
    setQuantity,
    removeItem,
    clearItems,
    updateDetails,
    totalCount,
    estimatedTotal,
    hasUnpricedItems,
    buildMessageText,
  } = useInquiry();

  const [copied, setCopied] = useState(false);
  const [previewExpanded, setPreviewExpanded] = useState(true);

  const messageText = buildMessageText();
  const mailtoHref = `mailto:kimdekoracje@wp.pl?subject=${encodeURIComponent(
    items.length > 0
      ? `Zapytanie ofertowe – Pierniczki KiM (${totalCount} szt.)`
      : "Zapytanie ofertowe – Pierniczki KiM"
  )}&body=${encodeURIComponent(messageText)}`;

  const copyMessage = async (channelLabel?: string) => {
    try {
      await navigator.clipboard.writeText(messageText);
      setCopied(true);
      toast.success(
        channelLabel
          ? `Skopiowano treść! Otwieram ${channelLabel} — wklej wiadomość w rozmowie.`
          : "Skopiowano treść — wklej ją w wiadomości na Instagramie, Messengerze lub w e-mailu."
      );
      setTimeout(() => setCopied(false), 2500);
      return true;
    } catch {
      toast.error("Nie udało się skopiować — zaznacz tekst ręcznie.");
      return false;
    }
  };

  return (
    <Sheet open={isDrawerOpen} onOpenChange={setDrawerOpen}>
      <SheetContent
        side="right"
        className="flex h-[100dvh] w-full flex-col gap-0 p-0 sm:max-w-md"
      >
        <SheetHeader className="shrink-0 border-b border-gingerbread/15 bg-cream/70 px-5 py-4 text-left">
          <div className="flex items-center justify-between pr-7">
            <SheetTitle className="font-display text-2xl font-bold text-foreground">
              Lista zapytania
            </SheetTitle>
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearItems}
                className="text-xs font-medium text-muted-foreground underline-offset-4 hover:text-destructive hover:underline"
              >
                Wyczyść
              </button>
            )}
          </div>
          <SheetDescription className="mt-2 flex items-start gap-2 rounded-xl border border-gingerbread/30 bg-white px-3 py-2 text-[13px] sm:text-sm font-semibold leading-snug text-gingerbread-dark shadow-sm">
            <Info size={16} className="mt-0.5 shrink-0 text-gingerbread" aria-hidden="true" />
            <span>
              Strona nie wysyła zamówienia automatycznie — skopiuj poniższą treść i
              wyślij ją do nas ręcznie przez Instagram, Messenger lub e-mail.
            </span>
          </SheetDescription>
        </SheetHeader>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gingerbread/30 bg-cream/40 p-6 text-center space-y-3">
              <p className="font-medium text-foreground">Lista jest pusta</p>
              <p className="text-xs text-muted-foreground">
                Wybierz wzory z oferty, aby wygenerować gotową wiadomość z cenami i ilościami.
              </p>
              <Button
                asChild
                onClick={() => setDrawerOpen(false)}
                className="bg-gingerbread text-white hover:bg-gingerbread-dark"
              >
                <Link to="/sets">Przejdź do oferty</Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 rounded-xl border border-gingerbread/15 bg-white p-2.5 shadow-sm"
                >
                  <Link
                    to={`/sets/${item.id}`}
                    onClick={() => setDrawerOpen(false)}
                    className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-cream"
                  >
                    <SetThumbnail
                      thumbnail={item.thumbnail}
                      alt={item.name}
                      sizes="56px"
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/sets/${item.id}`}
                        onClick={() => setDrawerOpen(false)}
                        className="truncate text-sm font-semibold text-foreground hover:text-gingerbread"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="shrink-0 text-muted-foreground hover:text-destructive"
                        aria-label={`Usuń ${item.name}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      <span className="text-xs text-muted-foreground">
                        {item.price}
                        {item.priceValue !== null && (
                          <strong className="ml-1.5 text-gingerbread-dark">
                            ({Math.round(item.priceValue * item.quantity)} zł)
                          </strong>
                        )}
                      </span>

                      <div className="inline-flex items-center rounded-full border border-gingerbread/25 bg-cream/50">
                        <button
                          type="button"
                          onClick={() => setQuantity(item.id, item.quantity - 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-l-full text-gingerbread hover:bg-cream"
                          aria-label={`Zmniejsz ilość: ${item.name}`}
                        >
                          <Minus size={13} />
                        </button>
                        <input
                          type="number"
                          min={1}
                          max={999}
                          value={item.quantity}
                          onChange={(e) => {
                            const parsed = parseInt(e.target.value, 10);
                            if (!Number.isNaN(parsed)) {
                              setQuantity(item.id, Math.max(1, Math.min(999, parsed)));
                            }
                          }}
                          aria-label={`Ilość sztuk: ${item.name}`}
                          className="h-7 w-9 bg-transparent text-center text-xs font-bold focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        />
                        <button
                          type="button"
                          onClick={() => setQuantity(item.id, item.quantity + 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-r-full text-gingerbread hover:bg-cream"
                          aria-label={`Zwiększ ilość: ${item.name}`}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="flex items-center justify-between rounded-xl bg-cream/80 px-3.5 py-2.5 text-sm">
                <span className="text-muted-foreground">
                  Razem ({totalCount} szt.)
                </span>
                {estimatedTotal > 0 && (
                  <span className="font-bold text-gingerbread-dark">
                    ok. {Math.round(estimatedTotal)} zł{hasUnpricedItems ? "+" : ""}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Jedno zwięzłe pole zamiast formularza */}
          <div>
            <label
              htmlFor="inquiry-note"
              className="mb-1 block text-xs font-medium text-muted-foreground"
            >
              Termin / uwagi (opcjonalnie)
            </label>
            <Input
              id="inquiry-note"
              placeholder="np. na 15 grudnia, pudełko prezentowe..."
              value={details.note}
              onChange={(e) => updateDetails({ note: e.target.value })}
              className="h-9 text-sm"
            />
          </div>

          {/* Rozsuwany podgląd gotowej wiadomości */}
          <div className="rounded-xl border border-gingerbread/20 bg-cream/40 overflow-hidden">
            <button
              type="button"
              onClick={() => setPreviewExpanded((prev) => !prev)}
              aria-expanded={previewExpanded}
              className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-gingerbread-dark hover:bg-cream/70 transition-colors"
            >
              <span>Gotowa treść do skopiowania</span>
              {previewExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>

            {previewExpanded && (
              <div className="border-t border-gingerbread/15 px-3.5 py-3">
                <pre className="whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-foreground">
                  {messageText}
                </pre>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-gingerbread/30 bg-cream/90 px-3.5 py-2.5 text-sm leading-relaxed">
            <p className="font-bold text-gingerbread-dark">
              Strona nie jest sklepem internetowym.
            </p>
            <p className="mt-0.5 text-[13px] font-medium text-foreground">
              Narzędzie generuje zapytanie ofertowe (m.in. o termin realizacji), które
              należy skopiować i wysłać do nas e-mailem albo w wiadomości na
              Instagramie lub Facebooku (Messenger).
            </p>
          </div>
        </div>

        {/* Stopka z jasnymi akcjami: kopiowanie lub bezpośrednia rozmowa (z kopiowaniem do schowka) */}
        <div className="shrink-0 border-t border-gingerbread/15 bg-white px-5 py-3.5 space-y-2">
          <Button
            type="button"
            onClick={() => void copyMessage()}
            className="h-11 w-full gap-2 bg-gingerbread text-white hover:bg-gingerbread-dark"
          >
            {copied ? <Check size={17} /> : <Copy size={17} />}
            {copied ? "Skopiowano! Wklej w wiadomości" : "Kopiuj treść zapytania"}
          </Button>

          <div className="grid grid-cols-3 gap-2">
            <a
              href="https://ig.me/m/pierniczkikim"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => void copyMessage("Instagram")}
              title="Skopiuj treść i otwórz rozmowę na Instagramie"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-gingerbread/30 px-2 text-xs font-semibold text-gingerbread-dark transition-colors hover:bg-cream"
            >
              <Instagram size={14} className="shrink-0" />
              <span>Instagram</span>
            </a>
            <a
              href="https://m.me/pierniczkikim"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => void copyMessage("Messenger")}
              title="Skopiuj treść i otwórz rozmowę na Messengerze"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-gingerbread/30 px-2 text-xs font-semibold text-gingerbread-dark transition-colors hover:bg-cream"
            >
              <MessageCircle size={14} className="shrink-0" />
              <span>Messenger</span>
            </a>
            <a
              href={mailtoHref}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-gingerbread/30 px-2 text-xs font-semibold text-gingerbread-dark transition-colors hover:bg-cream"
            >
              <Mail size={14} className="shrink-0" />
              <span>Poczta</span>
            </a>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default InquiryDrawer;