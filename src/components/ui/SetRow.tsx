import { Link } from "react-router-dom";
import { Minus, Plus } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import SetThumbnail from "./SetThumbnail";
import { useInquiry } from "@/context/InquiryContext";
import type { OfferTag } from "@/utils/setsLoader";

interface SetRowProps {
  id: string;
  name: string;
  description: string;
  price: string;
  thumbnail: string;
  hoverThumbnail?: string;
  tag?: OfferTag;
}

const SetRow = ({
  id,
  name,
  description,
  price,
  thumbnail,
  hoverThumbnail,
  tag = "pojedynczy",
}: SetRowProps) => {
  const { elementRef, isVisible } = useIntersectionObserver({
    rootMargin: "200px 0px",
  });
  const { addItem, getItemQuantity, setQuantity } = useInquiry();
  const quantity = getItemQuantity(id);

  return (
    <article
      ref={elementRef as React.RefObject<HTMLDivElement>}
      className={`group flex flex-row items-stretch overflow-hidden rounded-2xl border border-gingerbread/15 bg-white shadow-sm transition-all duration-200 hover:shadow-md ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
      }`}
    >
      <Link
        to={`/sets/${id}`}
        className="w-24 shrink-0 overflow-hidden bg-cream sm:w-36"
      >
        <SetThumbnail
          thumbnail={thumbnail}
          hoverThumbnail={hoverThumbnail}
          alt={name}
          sizes="(min-width: 640px) 144px, 96px"
          className="h-full w-full object-cover"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 p-3 sm:flex-row sm:items-center sm:gap-4 sm:p-4">
        <Link to={`/sets/${id}`} className="min-w-0 flex-1">
          <span className="inline-block rounded-full bg-cream px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-gingerbread-dark">
            {tag === "zestaw" ? "Zestaw" : "Pojedynczy"}
          </span>
          <h3 className="mt-1 font-semibold text-sm sm:text-lg text-foreground transition-colors group-hover:text-gingerbread line-clamp-2 leading-snug">
            {name}
          </h3>
          <p className="mt-0.5 text-xs sm:text-sm text-muted-foreground line-clamp-1 sm:line-clamp-2">
            {description}
          </p>
        </Link>

        <div className="flex shrink-0 items-center justify-between gap-3 pt-1 sm:flex-col sm:items-end sm:justify-center sm:border-l sm:border-gingerbread/10 sm:pl-4 sm:pt-0">
          <span className="whitespace-nowrap font-bold text-sm sm:text-base text-gingerbread-dark">
            {price}
          </span>

          {quantity > 0 ? (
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
              onClick={() => addItem({ id, name, price, thumbnail, tag }, 1)}
              className="inline-flex items-center gap-1 rounded-full bg-gingerbread px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-gingerbread-dark"
            >
              <Plus size={13} />
              Dodaj
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default SetRow;