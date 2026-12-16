import { useState, useEffect, useMemo } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import SetRow from "@/components/ui/SetRow";
import SetCard from "@/components/ui/SetCard";
import { Input } from "@/components/ui/input";
import { loadSets, getHoverImage } from "@/utils/setsLoader";
import type { GiftSet, OfferTag } from "@/utils/setsLoader";
import {
  Check,
  ChevronLeft,
  ClipboardList,
  Grid2X2,
  List,
  Search,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import siteConfig from "@/config/siteConfig.json";
import { useInquiry } from "@/context/InquiryContext";

const Sets = () => {
  const { elementRef, isVisible } = useIntersectionObserver();
  const [sets, setSets] = useState<GiftSet[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTag, setActiveTag] = useState<OfferTag | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedView, setSelectedView] = useState<"list" | "gallery">("gallery");
  const view = useIsMobile() ? "list" : selectedView;
  const navigate = useNavigate();
  const { totalCount, setDrawerOpen } = useInquiry();

  const visibleSets = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return sets.filter((set) => {
      if (activeTag && set.tag !== activeTag) return false;
      if (!query) return true;
      return (
        set.name.toLowerCase().includes(query) ||
        set.description.toLowerCase().includes(query) ||
        (set.shortDescription && set.shortDescription.toLowerCase().includes(query))
      );
    });
  }, [sets, activeTag, searchQuery]);

  const filters: { tag: OfferTag; label: string }[] = [
    { tag: "zestaw", label: "Zestawy pierników" },
    { tag: "pojedynczy", label: "Pojedyncze pierniczki" },
  ];

  useEffect(() => {
    document.title = "Oferta – Pierniczki KiM";
  }, []);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const loadedSets = await loadSets();
        setSets(loadedSets);
      } catch (error) {
        console.error("Failed to load sets:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <div className="pt-24 pb-28 md:pt-28">
      <div className="container mx-auto">
        <div className="mb-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex items-center text-sm font-medium text-gingerbread transition-colors hover:text-gingerbread-dark"
          >
            <ChevronLeft size={18} />
            <span>Strona główna</span>
          </button>

          {totalCount > 0 && (
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1.5 text-xs font-semibold text-gingerbread-dark border border-gingerbread/20 hover:bg-beige/60"
            >
              <ClipboardList size={14} />
              <span>Zapytanie ({totalCount})</span>
            </button>
          )}
        </div>

        <div
          ref={elementRef as React.RefObject<HTMLDivElement>}
          className={`mx-auto mb-8 max-w-2xl text-center transition-all duration-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h1 className="font-display text-3xl font-bold sm:text-5xl mb-2">
            {siteConfig.offerTitle}
          </h1>
          <p className="text-sm text-muted-foreground text-pretty">
            Dodaj wybrane wzory do listy, aby skopiować gotowe zapytanie na Instagram lub e-mail.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gingerbread border-r-transparent" />
          </div>
        ) : sets.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-lg text-muted-foreground">
              Aktualnie brak dostępnych pierniczków.
            </p>
          </div>
        ) : (
          <div className={`mx-auto ${view === "gallery" ? "max-w-6xl" : "max-w-4xl"}`}>
            <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div
                className="flex flex-wrap items-center justify-center gap-2 md:justify-start"
                role="group"
                aria-label="Filtruj ofertę"
              >
                {filters.map(({ tag, label }) => {
                  const active = activeTag === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveTag(active ? null : tag)}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-full border px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gingerbread ${
                        active
                          ? "border-gingerbread bg-gingerbread text-white shadow-sm"
                          : "border-gingerbread/30 bg-white text-gingerbread hover:border-gingerbread hover:bg-cream"
                      }`}
                    >
                      {active && <Check size={15} aria-hidden="true" />}
                      {label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                <div className="relative flex-1 md:w-64">
                  <Search
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Szukaj wzoru..."
                    aria-label="Szukaj wzoru w ofercie"
                    className="h-10 rounded-full border-gingerbread/25 bg-white pl-9 pr-8 text-sm"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      aria-label="Wyczyść wyszukiwanie"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                <div
                  className="hidden shrink-0 rounded-full border border-gingerbread/25 bg-white p-1 md:inline-flex"
                  role="group"
                  aria-label="Widok oferty"
                >
                  {(
                    [
                      { value: "gallery" as const, label: "Siatka", Icon: Grid2X2 },
                      { value: "list" as const, label: "Lista", Icon: List },
                    ] as const
                  ).map(({ value, label, Icon }) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={view === value}
                      onClick={() => setSelectedView(value)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        view === value
                          ? "bg-gingerbread text-white"
                          : "text-gingerbread hover:bg-cream"
                      }`}
                    >
                      <Icon size={15} aria-hidden="true" />
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {visibleSets.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-gingerbread/30 bg-cream/40 py-12 text-center px-4">
                <p className="text-muted-foreground">Brak pasujących produktów.</p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTag(null);
                    setSearchQuery("");
                  }}
                  className="mt-3 text-sm font-semibold text-gingerbread underline underline-offset-4 hover:text-gingerbread-dark"
                >
                  Pokaż całą ofertę
                </button>
              </div>
            ) : (
              <div
                className={
                  view === "list"
                    ? "space-y-3"
                    : "grid grid-cols-1 min-[380px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
                }
              >
                {visibleSets.map((set, index) =>
                  view === "list" ? (
                    <SetRow
                      key={set.id}
                      id={set.id}
                      name={set.name}
                      description={set.shortDescription || set.description}
                      price={set.price}
                      thumbnail={set.thumbnail}
                      hoverThumbnail={getHoverImage(set)}
                      tag={set.tag}
                    />
                  ) : (
                    <SetCard
                      key={set.id}
                      id={set.id}
                      name={set.name}
                      description={set.shortDescription || set.description}
                      price={set.price}
                      thumbnail={set.thumbnail}
                      hoverThumbnail={getHoverImage(set)}
                      tag={set.tag}
                      index={index}
                      showDescriptionOnMobile
                      showAddButton
                    />
                  )
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Sets;