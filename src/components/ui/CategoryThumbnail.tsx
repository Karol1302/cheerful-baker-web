import categoryThumbnails from "@/config/categoryThumbnails.json";
import { getAssetUrl } from "@/utils/url";

interface ThumbnailVariant {
  url: string;
  width: number;
}

const thumbnails: Partial<Record<string, ThumbnailVariant[]>> = categoryThumbnails;

interface CategoryThumbnailProps {
  src: string;
  alt: string;
  sizes: string;
  className: string;
}

const CategoryThumbnail = ({ src, alt, sizes, className }: CategoryThumbnailProps) => {
  const normalizedKey = src.startsWith("/") ? src : `/${src}`;
  const variants = thumbnails[normalizedKey] ?? thumbnails[src];
  const srcSet = variants
    ?.map(({ url, width }) => `${getAssetUrl(url)} ${width}w`)
    .join(", ");
  const fallback = variants?.[variants.length - 1]?.url ?? src;

  return (
    <img
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      sizes={srcSet ? sizes : undefined}
      srcSet={srcSet}
      src={getAssetUrl(fallback)}
    />
  );
};

export default CategoryThumbnail;