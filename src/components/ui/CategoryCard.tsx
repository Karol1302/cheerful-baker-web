import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { Badge } from "./badge";
import CategoryThumbnail from "./CategoryThumbnail";

interface CategoryCardProps {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  index: number;
  useCollage?: boolean;
  current?: boolean;
  collageImages?: string[];
  imageCount?: number;
}

const CategoryCard = ({
  id,
  name,
  description,
  thumbnail,
  index,
  useCollage = false,
  current = false,
  collageImages = [],
  imageCount,
}: CategoryCardProps) => {
  const { elementRef, isVisible } = useIntersectionObserver({
    rootMargin: "150px 0px",
  });

  return (
    <div
      ref={elementRef as React.RefObject<HTMLDivElement>}
      className={`cursor-pointer group overflow-hidden rounded-2xl border border-gingerbread/10 bg-white ${
        current
          ? "ring-2 ring-gingerbread shadow-md"
          : "shadow-sm hover:shadow-xl"
      } transition-all duration-300 hover:-translate-y-1.5 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
      style={{ transitionDelay: `${Math.min(index * 75, 225)}ms` }}
    >
      <Link to={`/gallery/${id}`} className="block h-full">
        <div className="relative aspect-square overflow-hidden bg-cream">
          {useCollage && collageImages && collageImages.length >= 4 ? (
            <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-0.5 bg-white transition-transform duration-700 ease-out group-hover:scale-[1.08]">
              {collageImages.slice(0, 4).map((imgUrl, i) => (
                <div key={i} className="overflow-hidden bg-cream">
                  <CategoryThumbnail
                    src={imgUrl}
                    alt={`${name} realizacja ${i + 1}`}
                    sizes="(min-width: 1024px) 180px, (min-width: 640px) 22vw, 45vw"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>
              ))}
            </div>
          ) : (
            <CategoryThumbnail
              src={thumbnail}
              alt={name}
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
          )}

          {/* Elegancka winieta i wysuwająca się etykieta na hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between text-white opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
          >
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur-md">
              {imageCount ? `${imageCount} zdjęć` : "Zobacz zdjęcia"}
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-gingerbread-dark shadow">
              <ArrowRight size={15} />
            </span>
          </div>

          {current && (
            <div className="absolute top-2.5 right-2.5">
              <Badge variant="default" className="bg-gingerbread text-white shadow-sm">
                Aktualna oferta
              </Badge>
            </div>
          )}
        </div>
        <div className="bg-white p-4">
          <h3 className="font-semibold text-base text-foreground transition-colors group-hover:text-gingerbread">
            {name}
          </h3>
          {description && (
            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
              {description}
            </p>
          )}
        </div>
      </Link>
    </div>
  );
};

export default CategoryCard;