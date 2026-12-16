import { Link, useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import ImageGallery from "@/components/ui/ImageGallery";
import { loadSets } from "@/utils/setsLoader";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Copy,
  Instagram,
  Mail,
  MessageCircle,
  Minus,
  Plus,
} from "lucide-react";
import type { GiftSet } from "@/utils/setsLoader";
import { getAssetUrl } from "@/utils/url";
import { parsePriceValue, useInquiry } from "@/context/InquiryContext";
import { toast } from "sonner";

const SetDetail = () => {
  const { setId } = useParams();
  const navigate = useNavigate();
  const [sets, setSets] = useState<GiftSet[]>([]);
  const [loading, setLoading] = useState(true);
  const [animateIn, setAnimateIn] = useState(false);
  const [currentGalleryIndex, setCurrentGalleryIndex] = useState<number | null>(null);
  const [qty, setQty] = useState(1);
  const [copiedSingle, setCopiedSingle] = useState(false);

  const {
    addItem,
    getItemQuantity,
    totalCount,
    setDrawerOpen,
    buildMessageText,
  } = useInquiry();

  const openGallery = (index: number) => setCurrentGalleryIndex(index);
  const closeGallery = () => setCurrentGalleryIndex(null);

  useEffect(() => {
    setAnimateIn(true);
  }, []);

  useEffect(() => {
    let active = true;
    const loadOffer = async () => {
      try {
        const products = await loadSets();
        if (active) setSets(products);
      } catch (error) {
        console.error("Failed to load set:", error);
      } finally {
        if (active) setLoading(false);
      }
    };
    loadOffer();
    return () => {
      active = false;
    };
  }, []);

  const currentIndex = sets.findIndex((product) => product.id === setId);
  const set = sets[currentIndex];
  const previousSet = sets[currentIndex - 1];
  const nextSet = sets[currentIndex + 1];

  useEffect(() => {
    if (!loading && currentIndex === -1) navigate("/sets", { replace: true });
  }, [loading, currentIndex, navigate]);

  useEffect(() => {
    if (set) {
      document.title = `${set.name} – Pierniczki KiM`;
    }
  }, [set]);

  useEffect(() => {
    setCurrentGalleryIndex(null);
    setQty(1);
    setCopiedSingle(false);
    return () => {
      document.body.style.overflow = "";
    };
  }, [setId]);

  if (loading) {
    return (
      <div className="pt-28 pb-24 flex justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gingerbread border-r-transparent" />
      </div>
    );
  }

  if (!set) {
    return null;
  }

  const inInquiryQty = getItemQuantity(set.id);

  const galleryItems = set.images.map((img, index) => ({
    id: index + 1,
    title: img.description || `${set.name} – zdjęcie ${index + 1}`,
    description: img.description || "",
    imageUrl: getAssetUrl(img.url),
  }));

  const mainImage = galleryItems[0];
  const extraImages = galleryItems.slice(1);

  const singleItemMessage = buildMessageText(
    [
      {
        id: set.id,
        name: set.name,
        price: set.price,
        priceValue: parsePriceValue(set.price),
        thumbnail: set.thumbnail,
        tag: set.tag,
        quantity: qty,
      },
    ],
    { note: "" }
  );

  const mailtoHref = `mailto:kimdekoracje@wp.pl?subject=${encodeURIComponent(
    `Zapytanie ofertowe: ${set.name} (${qty} szt.)`
  )}&body=${encodeURIComponent(singleItemMessage)}`;

  const handleCopySingle = async (channelLabel?: string) => {
    try {
      await navigator.clipboard.writeText(singleItemMessage);
      setCopiedSingle(true);
      toast.success(
        channelLabel
          ? `Skopiowano treść! Otwieram ${channelLabel} — wklej wiadomość w rozmowie.`
          : "Skopiowano treść — wyślij ją do nas na Instagramie, Messengerze lub e-mailem."
      );
      setTimeout(() => setCopiedSingle(false), 2500);
    } catch {
      toast.error("Nie udało się skopiować automatycznie.");
    }
  };

  const productLink = (
    product: GiftSet | undefined,
    direction: "previous" | "next"
  ) => {
    const previous = direction === "previous";
    const label = previous ? "Poprzedni produkt" : "Następny produkt";
    const className = `inline-flex min-h-11 w-full items-center justify-center gap-1 rounded-xl border px-2 py-2 text-center text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gingerbread min-[360px]:text-sm md:px-3 md:py-3 ${
      product
        ? "border-gingerbread/30 bg-white text-gingerbread hover:bg-cream"
        : "border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed"
    }`;
    const content = (
      <>
        {previous && (
          <ChevronLeft size={18} className="shrink-0 max-md:size-4" aria-hidden="true" />
        )}
        <span>{label}</span>
        {!previous && (
          <ChevronRight size={18} className="shrink-0 max-md:size-4" aria-hidden="true" />
        )}
      </>
    );
    return product ? (
      <Link
        to={`/sets/${product.id}`}
        className={className}
        aria-label={`${label}: ${product.name}`}
      >
        {content}
      </Link>
    ) : (
      <button type="button" disabled className={className}>
        {content}
      </button>
    );
  };

  const productLinks = (
    <>
      {productLink(previousSet, "previous")}
      {productLink(nextSet, "next")}
    </>
  );

  return (
    <div className="pb-28 pt-16 md:pt-28">
      <nav
        className="sticky top-16 z-30 grid grid-cols-2 gap-2 border-b border-gingerbread/20 bg-white/95 backdrop-blur px-4 py-2 md:hidden"
        aria-label="Nawigacja między produktami"
      >
        {productLinks}
      </nav>

      <div className="container mx-auto max-md:pt-5">
        <button
          type="button"
          onClick={() => navigate("/sets")}
          className="mb-6 inline-flex items-center text-sm font-medium text-gingerbread transition-colors hover:text-gingerbread-dark"
        >
          <ChevronLeft size={18} />
          <span>Powrót do oferty</span>
        </button>

        <div
          className={`mx-auto mb-12 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2 md:items-start transition-all duration-500 ${
            animateIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* Zdjęcia: na mobile na górze, na desktopie po prawej */}
          <div className="order-first md:order-last space-y-3">
            {mainImage && (
              <button
                type="button"
                onClick={() => openGallery(0)}
                className="group relative block w-full overflow-hidden rounded-2xl border border-gingerbread/15 bg-cream shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gingerbread"
                aria-label={`Powiększ zdjęcie: ${mainImage.title}`}
              >
                <img
                  src={mainImage.imageUrl}
                  alt={mainImage.title}
                  className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>
            )}

            {extraImages.length > 0 && (
              <ImageGallery
                items={extraImages}
                compactThumbnails
                onImageClick={(index) => openGallery(index + 1)}
              />
            )}
          </div>

          {/* Szczegóły i minimalistyczny panel zapytania */}
          <div className="flex flex-col gap-5 text-left">
            <div>
              <span className="inline-block rounded-full bg-cream px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gingerbread-dark">
                {set.tag === "zestaw" ? "Zestaw" : "Pojedynczy"}
              </span>
              <h1 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
                {set.name}
              </h1>
              <p className="mt-2 text-2xl font-bold text-gingerbread-dark">
                {set.price}
              </p>
            </div>

            <div className="text-muted-foreground text-pretty leading-relaxed">
              {set.description.split("\n").map((paragraph, idx) => (
                <p key={idx} className="mb-3 last:mb-0">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="rounded-2xl border border-gingerbread/20 bg-cream/55 p-4 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-xl border border-gingerbread/30 bg-white">
                  <button
                    type="button"
                    onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                    className="flex h-11 w-10 items-center justify-center rounded-l-xl text-gingerbread hover:bg-cream"
                    aria-label="Zmniejsz ilość"
                  >
                    <Minus size={16} />
                  </button>
                  <input
                    type="number"
                    min={1}
                    max={999}
                    value={qty}
                    onChange={(e) => {
                      const parsed = parseInt(e.target.value, 10);
                      if (!Number.isNaN(parsed)) {
                        setQty(Math.max(1, Math.min(999, parsed)));
                      }
                    }}
                    aria-label="Liczba sztuk"
                    className="h-11 w-14 bg-transparent text-center text-base font-bold text-foreground focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <button
                    type="button"
                    onClick={() => setQty((prev) => Math.min(999, prev + 1))}
                    className="flex h-11 w-10 items-center justify-center rounded-r-xl text-gingerbread hover:bg-cream"
                    aria-label="Zwiększ ilość"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    addItem(
                      {
                        id: set.id,
                        name: set.name,
                        price: set.price,
                        thumbnail: set.thumbnail,
                        tag: set.tag,
                      },
                      qty
                    )
                  }
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-gingerbread px-5 py-2.5 text-sm sm:text-base font-semibold text-white shadow-sm transition-colors hover:bg-gingerbread-dark"
                >
                  <Plus size={18} />
                  Dodaj do listy zapytania
                </button>
              </div>

              {(inInquiryQty > 0 || totalCount > 0) && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white/90 px-3.5 py-2 text-xs sm:text-sm">
                  <span className="text-muted-foreground">
                    {inInquiryQty > 0
                      ? `Na liście: ${inInquiryQty} szt.`
                      : `Na liście: ${totalCount} szt.`}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(true)}
                    className="inline-flex items-center gap-1 font-semibold text-gingerbread hover:text-gingerbread-dark underline underline-offset-4"
                  >
                    <ClipboardList size={14} />
                    Otwórz listę ({totalCount})
                  </button>
                </div>
              )}

              <div className="border-t border-gingerbread/15 pt-3 space-y-2">
                <p className="text-xs text-muted-foreground">
                  Pytasz tylko o ten wzór? Skopiuj gotową wiadomość i wyślij ją do nas bezpośrednio:
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => void handleCopySingle()}
                    className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-gingerbread/30 bg-white px-3 text-xs font-medium text-gingerbread-dark transition-colors hover:bg-cream"
                  >
                    {copiedSingle ? <Check size={14} /> : <Copy size={14} />}
                    {copiedSingle ? "Skopiowano" : "Kopiuj zapytanie"}
                  </button>
                  <a
                    href="https://ig.me/m/pierniczkikim"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => void handleCopySingle("Instagram")}
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-gingerbread/30 bg-white px-3 text-xs font-medium text-gingerbread-dark transition-colors hover:bg-cream"
                  >
                    <Instagram size={14} />
                    Instagram
                  </a>
                  <a
                    href="https://m.me/pierniczkikim"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => void handleCopySingle("Messenger")}
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-gingerbread/30 bg-white px-3 text-xs font-medium text-gingerbread-dark transition-colors hover:bg-cream"
                  >
                    <MessageCircle size={14} />
                    Messenger
                  </a>
                  <a
                    href={mailtoHref}
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-gingerbread/30 bg-white px-3 text-xs font-medium text-gingerbread-dark transition-colors hover:bg-cream"
                  >
                    <Mail size={14} />
                    Poczta
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <nav
          className="mx-auto hidden max-w-5xl grid-cols-2 gap-3 md:grid"
          aria-label="Nawigacja między produktami"
        >
          {productLinks}
        </nav>

        {currentGalleryIndex !== null && (
          <ImageGallery
            items={galleryItems}
            startIndex={currentGalleryIndex}
            onClose={closeGallery}
            isLightbox={true}
          />
        )}
      </div>
    </div>
  );
};

export default SetDetail;