import offerThumbnails from "@/config/offerThumbnails.json";
import { getAssetUrl } from "@/utils/url";

interface ThumbnailVariant {
  url: string;
  width: number;
}

const thumbnails: Partial<Record<string, ThumbnailVariant[]>> = offerThumbnails;

interface SetThumbnailProps {
  thumbnail: string;
  hoverThumbnail?: string;
  alt: string;
  sizes: string;
  className: string;
  showIndicator?: boolean;
}

function resolveImageProps(path: string) {
  const variants = thumbnails[path];
  const srcSet = variants
    ?.map(({ url, width }) => `${getAssetUrl(url)} ${width}w`)
    .join(", ");
  const fallback = variants?.[variants.length - 1]?.url ?? path;
  return {
    srcSet,
    src: getAssetUrl(fallback),
  };
}

const SetThumbnail = ({
  thumbnail,
  hoverThumbnail,
  alt,
  sizes,
  className,
  showIndicator = false,
}: SetThumbnailProps) => {
  const mainImg = resolveImageProps(thumbnail);
  const hasHover = Boolean(hoverThumbnail && hoverThumbnail !== thumbnail);
  const altImg = hasHover && hoverThumbnail ? resolveImageProps(hoverThumbnail) : null;

  if (!altImg) {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <img
          alt={alt}
          className={`${className} transition-transform duration-500 ease-out group-hover:scale-[1.13]`}
          loading="lazy"
          decoding="async"
          sizes={mainImg.srcSet ? `auto, ${sizes}` : undefined}
          srcSet={mainImg.srcSet}
          src={mainImg.src}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden">
      <img
        alt={alt}
        className={`${className} transition-all duration-500 ease-out group-hover:scale-105 group-hover:opacity-0`}
        loading="lazy"
        decoding="async"
        sizes={mainImg.srcSet ? `auto, ${sizes}` : undefined}
        srcSet={mainImg.srcSet}
        src={mainImg.src}
      />
      <img
        alt={`${alt} – drugie ujęcie`}
        aria-hidden="true"
        className={`${className} absolute inset-0 opacity-0 scale-105 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-100`}
        loading="lazy"
        decoding="async"
        sizes={altImg.srcSet ? `auto, ${sizes}` : undefined}
        srcSet={altImg.srcSet}
        src={altImg.src}
      />
      {showIndicator && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-black/35 px-1.5 py-1 backdrop-blur-[2px]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white transition-opacity duration-300 group-hover:opacity-45" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/45 transition-all duration-300 group-hover:bg-white group-hover:scale-110" />
        </div>
      )}
    </div>
  );
};

export default SetThumbnail;