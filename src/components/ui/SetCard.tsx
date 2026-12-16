import { Link } from "react-router-dom";
import { Minus, Plus } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import SetThumbnail from "./SetThumbnail";
import { useInquiry } from "@/context/InquiryContext";
import type { OfferTag } from "@/utils/setsLoader";

interface SetCardProps {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  hoverThumbnail?: string;
  index: number;
  price?: string;
  tag?: OfferTag;
  showDescriptionOnMobile?: boolean;
  showAddButton?: boolean;
}

const SetCard = ({
  id,
  name,
  description,
  thumbnail,
  hoverThumbnail,
  index,
  price,
  tag = "pojedynczy",
  showDescriptionOnMobile = false,
  showAddButton = false,
}: SetCardProps) => {
  const { elementRef, isVisible } = useIntersectionObserver({
    rootMargin: "200px 0px",
  });
  const { addItem, getItemQuantity, setQuantity } = useInquiry();
  const quantity = getItemQuantity(id);

  return (
    <article
      ref={elementRef as React.RefObject<HTMLDivElement>}
      className={`group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-gingerbread/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
      }`}
      style={{ transitionDelay: `${Math.min(index * 30, 90)}ms` }}
    >
      <Link to={`/sets/${id}`} className="flex flex-1 flex-col">
        <div className="relative aspect-square overflow-hidden bg-cream">
          <SetThumbnail
            thumbnail={thumbnail}
            hoverThumbnail={hoverThumbnail}
            alt={name}
            sizes="(min-width: 1264px) 368px, (min-width: 600px) calc((100vw - 160px) / 3), (min-width: 340px) calc((100vw - 64px) / 2), calc(100vw - 32px)"
            className="h-full w-full object-cover"
            showIndicator
          />
          <span className="absolute top-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-gingerbread-dark shadow-sm backdrop-blur-sm">
            {tag === "zestaw" ? "Zestaw" : "Pojedynczy"}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-3 md:p-4">
          <h3 className="font-semibold text-sm sm:text-base text-foreground transition-colors group-hover:text-gingerbread line-clamp-2">
            {name}
          </h3>
          {description && (
            <p
              className={`${
                showDescriptionOnMobile ? "" : "hidden md:block"
              } mt-1 text-xs sm:text-sm text-muted-foreground line-clamp-2`}
            >
              {description}
            </p>
          )}
        </div>
      </Link>

      {(price || showAddButton) && (
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-gingerbread/10 px-3 py-2.5 md:px-4">
          {price ? (
            <span className="font-bold text-sm sm:text-base text-gingerbread-dark whitespace-nowrap">
              {price}
            </span>
          ) : (
            <span />
          )}

          {showAddButton &&
            (quantity > 0 ? (
              <div className="inline-flex items-center rounded-full border border-gingerbread/30 bg-cream/60">
                <button
                  type="button"
                  onClick={() => setQuantity(id, quantity - 1)}
                  className="flex h-8 w-8 items-center justify-center rounded-l-full text-gingerbread hover:bg-cream"
                  aria-label={`Zmniejsz ilość: ${name}`}
                >
                  <Minus size={14} />
                </button>
                <span className="min-w-[1.5rem] text-center text-xs font-bold text-gingerbread-dark">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(id, quantity + 1)}
                  className="flex h-8 w-8 items-center justify-center rounded-r-full text-gingerbread hover:bg-cream"
                  aria-label={`Zwiększ ilość: ${name}`}
                >
                  <Plus size={14} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() =>
                  addItem({ id, name, price: price ?? "", thumbnail, tag }, 1)
                }
                className="inline-flex items-center gap-1 rounded-full border border-gingerbread/30 bg-cream/60 px-3 py-1.5 text-xs font-semibold text-gingerbread-dark transition-colors hover:bg-gingerbread hover:text-white"
              >
                <Plus size={13} />
                Zapytaj
              </button>
            ))}
        </div>
      )}
    </article>
  );
};

export default SetCard;