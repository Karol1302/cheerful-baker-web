import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import CategoryThumbnail from "./CategoryThumbnail";
import { getAssetUrl } from "@/utils/url";

interface GalleryItem {
  id: number;
  title: string;
  description?: string;
  imageUrl: string;
  rawUrl?: string;
}

interface ImageGalleryProps {
  items: GalleryItem[];
  isLightbox?: boolean;
  startIndex?: number;
  onClose?: () => void;
  onImageClick?: (index: number) => void;
  compactThumbnails?: boolean;
}

const ImageGallery = ({
  items,
  isLightbox = false,
  startIndex = 0,
  onClose,
  onImageClick,
  compactThumbnails = false,
}: ImageGalleryProps) => {
  const [internalSelectedIndex, setInternalSelectedIndex] = useState(
    isLightbox ? startIndex : 0
  );
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(
    isLightbox ? items[startIndex] ?? null : null
  );

  const isLightboxOpen = isLightbox || selectedImage !== null;
  const { elementRef, isVisible } = useIntersectionObserver({
    rootMargin: "150px 0px",
  });

  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const minSwipeDistance = 50;

  useEffect(() => {
    if (isLightbox && items.length > 0) {
      document.body.style.overflow = "hidden";
      setSelectedImage(items[startIndex] ?? items[0]);
      setInternalSelectedIndex(startIndex);
    }
  }, [isLightbox, items, startIndex]);

  const openLightbox = (item: GalleryItem) => {
    setSelectedImage(item);
    const index = items.findIndex((i) => i.id === item.id);
    setInternalSelectedIndex(index >= 0 ? index : 0);
    document.body.style.overflow = "hidden";
  };

  const handleClose = useCallback(() => {
    if (isLightbox && onClose) {
      onClose();
    } else {
      setSelectedImage(null);
    }
    document.body.style.overflow = "";
  }, [isLightbox, onClose]);

  const navigateToImage = useCallback(
    (direction: "next" | "prev") => {
      if (!isLightboxOpen || items.length === 0) return;

      const newIndex =
        direction === "next"
          ? (internalSelectedIndex + 1) % items.length
          : (internalSelectedIndex - 1 + items.length) % items.length;

      setInternalSelectedIndex(newIndex);
      setSelectedImage(items[newIndex]);
    },
    [isLightboxOpen, internalSelectedIndex, items]
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isLightboxOpen) return;

      if (event.key === "ArrowRight") {
        navigateToImage("next");
      } else if (event.key === "ArrowLeft") {
        navigateToImage("prev");
      } else if (event.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLightboxOpen, navigateToImage, handleClose]);

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > minSwipeDistance) {
      navigateToImage("next");
    } else if (distance < -minSwipeDistance) {
      navigateToImage("prev");
    }
  };

  const maxVisibleThumbnails = compactThumbnails ? 6 : items.length;
  const isGridMode = !isLightbox;
  const visibleItems = isGridMode
    ? items.slice(0, maxVisibleThumbnails)
    : items;
  const extraCount = isGridMode
    ? Math.max(0, items.length - maxVisibleThumbnails)
    : 0;

  return (
    <>
      {!isLightbox && (
        <div
          ref={elementRef as React.RefObject<HTMLDivElement>}
          className={`grid w-full transition-opacity duration-500 ${
            compactThumbnails
              ? "grid-cols-4 sm:grid-cols-4 gap-2.5"
              : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5"
          } ${isVisible ? "opacity-100" : "opacity-0"}`}
        >
          {visibleItems.map((item, index) => {
            const isLastVisible = index === visibleItems.length - 1;
            const showOverlayCount =
              extraCount > 0 && isLastVisible && isGridMode;

            return (
              <button
                key={item.id}
                type="button"
                className={`group relative aspect-square w-full overflow-hidden rounded-xl border border-gingerbread/15 bg-cream shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gingerbread ${
                  isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`}
                style={{ transitionDelay: `${Math.min(index * 40, 240)}ms` }}
                onClick={() => {
                  if (onImageClick) {
                    onImageClick(index);
                  } else {
                    openLightbox(item);
                  }
                }}
                aria-label={`Powiększ zdjęcie: ${item.title}`}
              >
                {item.rawUrl?.startsWith("/categories/") ? (
                  <CategoryThumbnail
                    src={item.rawUrl}
                    alt={item.title}
                    sizes="(min-width: 1024px) 280px, (min-width: 640px) 30vw, 45vw"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                ) : (
                  <img
                    src={item.imageUrl || getAssetUrl(item.rawUrl || "")}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                )}

                {!showOverlayCount && (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gingerbread-dark shadow-sm opacity-0 scale-90 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100"
                    >
                      <ZoomIn size={15} />
                    </span>
                    {!compactThumbnails && item.title && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-3 bottom-2.5 text-left text-white opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
                      >
                        <p className="line-clamp-2 text-xs font-medium leading-snug drop-shadow">
                          {item.description || item.title}
                        </p>
                      </div>
                    )}
                  </>
                )}

                {showOverlayCount && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/55 backdrop-blur-[1px] transition-colors group-hover:bg-black/45">
                    <span className="text-base font-bold text-white sm:text-lg">
                      +{extraCount}
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}

      {isLightboxOpen && selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/92 p-4 animate-fade-in"
          onClick={handleClose}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div className="flex w-full max-w-4xl items-center justify-between pb-3 text-white">
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
              {internalSelectedIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
              onClick={(e) => {
                e.stopPropagation();
                handleClose();
              }}
              aria-label="Zamknij podgląd"
            >
              <X size={22} />
            </button>
          </div>

          {items.length > 1 && (
            <>
              <button
                type="button"
                className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/75"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateToImage("prev");
                }}
                aria-label="Poprzednie zdjęcie"
              >
                <ChevronLeft size={26} />
              </button>

              <button
                type="button"
                className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/75"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateToImage("next");
                }}
                aria-label="Następne zdjęcie"
              >
                <ChevronRight size={26} />
              </button>
            </>
          )}

          <div
            className="max-h-[75vh] w-full max-w-4xl animate-scale-in text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.imageUrl}
              alt={selectedImage.title}
              className="mx-auto max-h-[70vh] w-auto max-w-full rounded-lg object-contain"
            />
            <div className="mt-3 text-white">
              <h3 className="text-base font-medium sm:text-lg">
                {selectedImage.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ImageGallery;