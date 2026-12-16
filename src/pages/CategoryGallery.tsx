import { useParams, useNavigate, Link } from "react-router-dom";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import ImageGallery from "@/components/ui/ImageGallery";
import { getCategory } from "@/utils/configLoader";
import { ChevronLeft, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Category } from "@/utils/categoriesLoader";
import { Badge } from "@/components/ui/badge";
import { getAssetUrl } from "@/utils/url";

const CategoryGallery = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const { elementRef } = useIntersectionObserver();
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCategory = async () => {
      setLoading(true);
      try {
        if (categoryId) {
          const categoryData = await getCategory(categoryId);
          if (categoryData) {
            setCategory(categoryData);
          } else {
            navigate("/gallery", { replace: true });
          }
        }
      } catch (error) {
        console.error("Failed to load category:", error);
        navigate("/gallery", { replace: true });
      } finally {
        setLoading(false);
      }
    };
    loadCategory();
  }, [categoryId, navigate]);

  useEffect(() => {
    if (category) {
      document.title = `${category.name} – Galeria – Pierniczki KiM`;
    }
  }, [category]);

  if (loading) {
    return (
      <div className="pt-28 pb-24 flex justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gingerbread border-r-transparent" />
      </div>
    );
  }

  if (!category) {
    return null;
  }

  const galleryItems = category.images.map((img, index) => ({
    id: index + 1,
    title: img.description || `${category.name} – zdjęcie ${index + 1}`,
    description: img.description || "",
    imageUrl: getAssetUrl(img.url),
    rawUrl: img.url,
  }));

  return (
    <div className="pt-24 pb-24 md:pt-28">
      <div className="container mx-auto">
        <button
          type="button"
          onClick={() => navigate("/gallery")}
          className="mb-6 inline-flex items-center text-sm font-medium text-gingerbread transition-colors hover:text-gingerbread-dark"
        >
          <ChevronLeft size={18} />
          <span>Powrót do kategorii</span>
        </button>

        <div
          ref={elementRef as React.RefObject<HTMLDivElement>}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
            <h1 className="font-display text-4xl font-bold sm:text-5xl">
              {category.name}
            </h1>
            {category.current && (
              <Badge variant="outline" className="bg-gingerbread text-white">
                Aktualna oferta
              </Badge>
            )}
          </div>
          <p className="text-muted-foreground text-pretty">
            {category.description}
          </p>
        </div>

        <ImageGallery items={galleryItems} />

        <div className="mt-14 rounded-2xl border border-gingerbread/15 bg-cream/60 p-6 text-center max-w-2xl mx-auto">
          <Sparkles className="mx-auto mb-2 h-6 w-6 text-gingerbread" />
          <p className="font-medium text-foreground">
            Podoba Ci się taki styl zdobienia?
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Napisz do nas na Instagramie lub e-mailem, jeśli marzą Ci się podobne pierniczki
            na Twoją okazję.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <Link
              to="/sets"
              className="rounded-full bg-gingerbread px-5 py-2.5 text-sm font-semibold text-white hover:bg-gingerbread-dark"
            >
              Sprawdź aktualną ofertę
            </Link>
            <Link
              to="/contact"
              className="rounded-full border border-gingerbread/30 bg-white px-5 py-2.5 text-sm font-semibold text-gingerbread hover:bg-cream"
            >
              Dane kontaktowe
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryGallery;