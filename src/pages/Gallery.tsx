import { useState, useEffect } from "react";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import CategoryCard from "@/components/ui/CategoryCard";
import { getSortedCategories } from "@/utils/configLoader";
import type { Category } from "@/utils/categoriesLoader";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Gallery = () => {
  const { elementRef, isVisible } = useIntersectionObserver();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Galeria – Pierniczki KiM";
  }, []);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const sortedCategories = await getSortedCategories();
        setCategories(sortedCategories);
      } catch (error) {
        console.error("Failed to load categories:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <div className="pt-24 pb-24 md:pt-28">
      <div className="container mx-auto">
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
          className={`mx-auto mb-12 max-w-2xl text-center transition-all duration-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h1 className="font-display text-4xl font-bold sm:text-5xl mb-3">Galeria</h1>
          <p className="text-muted-foreground text-pretty">
            Przeglądaj naszą kolekcję ręcznie dekorowanych pierniczków. Wybierz kategorię,
            aby zobaczyć więcej inspiracji.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gingerbread border-r-transparent" />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => {
              const hasEnoughImages = category.images && category.images.length >= 4;
              const imageUrls = hasEnoughImages
                ? category.images.slice(0, 4).map((img) => img.url)
                : [];

              return (
                <CategoryCard
                  key={category.id}
                  id={category.id}
                  name={category.name}
                  description={category.description}
                  thumbnail={category.thumbnail}
                  index={index}
                  useCollage={hasEnoughImages}
                  current={category.current}
                  collageImages={imageUrls}
                  imageCount={category.images?.length}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;