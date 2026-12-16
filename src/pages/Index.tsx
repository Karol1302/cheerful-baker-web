import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import HeroSection from "@/components/ui/HeroSection";
import SocialMediaBanner from "@/components/ui/SocialMediaBanner";
import ServiceCard from "@/components/ui/ServiceCard";
import ScallopDivider from "@/components/ui/ScallopDivider";
import CookieBackdrop from "@/components/ui/CookieBackdrop";
import SnowfallBackdrop from "@/components/ui/SnowfallBackdrop";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { loadSets, getHoverImage, GiftSet } from "@/utils/setsLoader";
import { getSortedCategories, Category } from "@/utils/categoriesLoader";
import SetCard from "@/components/ui/SetCard";
import CategoryCard from "@/components/ui/CategoryCard";
import {
  HandHeart,
  Leaf,
  Brush,
  Sparkles,
  Gift,
  Tag,
  ArrowRight,
  ClipboardList,
  Copy,
  CalendarCheck,
} from "lucide-react";
import siteConfig from "@/config/siteConfig.json";

const Index = () => {
  const { elementRef: productsRef, isVisible: productsVisible } = useIntersectionObserver();
  const { elementRef: stepsRef, isVisible: stepsVisible } = useIntersectionObserver();
  const { elementRef: servicesRef, isVisible: servicesVisible } = useIntersectionObserver();
  const { elementRef: categoriesRef, isVisible: categoriesVisible } = useIntersectionObserver();

  const [currentSets, setCurrentSets] = useState<GiftSet[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

  useEffect(() => {
    document.title = "Pierniczki KiM – Ręcznie dekorowane pierniczki";
  }, []);

  useEffect(() => {
    const loadAllSets = async () => {
      setLoading(true);
      try {
        const allSets = await loadSets();
        const giftSets = allSets.filter((product) => product.tag === "zestaw").slice(0, 3);
        const singleCookies = allSets
          .filter((product) => product.tag === "pojedynczy")
          .slice(0, 3);
        setCurrentSets([...giftSets, ...singleCookies]);
      } catch (error) {
        console.error("Failed to load sets:", error);
      } finally {
        setLoading(false);
      }
    };

    loadAllSets();
  }, []);

  useEffect(() => {
    const loadCategories = async () => {
      setCategoriesLoading(true);
      try {
        const allCategories = await getSortedCategories();
        setCategories(allCategories.slice(0, 3));
      } catch (error) {
        console.error("Failed to load categories:", error);
      } finally {
        setCategoriesLoading(false);
      }
    };

    loadCategories();
  }, []);

  return (
    <div className="pt-0">
      <HeroSection
        title="Witamy w świecie słodkiego rękodzieła"
        subtitle="Zajmujemy się tworzeniem wyjątkowych ręcznie dekorowanych pierniczków."
      />

      {/* Dzielnik 1: Hero -> Oferta */}
      <ScallopDivider
        fillClassName="fill-background"
        className="relative z-20 -mt-5 sm:-mt-7"
      />

      <div id="content">
        {/* Aktualna oferta */}
        <section className="relative overflow-hidden bg-background py-14 md:py-20">
          <CookieBackdrop variant="offer" />
          <div className="container relative z-10 mx-auto">
            <div
              ref={productsRef as React.RefObject<HTMLDivElement>}
              className={`mx-auto mb-10 max-w-2xl text-center transition-all duration-700 ${
                productsVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="font-display text-3xl font-bold sm:text-4xl mb-3">
                <Link
                  to="/sets"
                  className="underline-offset-4 transition-colors hover:text-gingerbread-dark hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gingerbread"
                >
                  {siteConfig.offerTitle}
                </Link>
              </h2>
              <p className="text-muted-foreground text-pretty">
                Wybierz wzory z oferty lub napisz do nas po indywidualny projekt.
              </p>
            </div>

            {loading ? (
              <div className="flex justify-center py-8">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-gingerbread border-r-transparent" />
              </div>
            ) : currentSets.length > 0 ? (
              <div className="mx-auto grid max-w-5xl grid-cols-1 min-[380px]:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {currentSets.map((set, index) => (
                  <SetCard
                    key={set.id}
                    id={set.id}
                    name={set.name}
                    description={set.shortDescription || set.description}
                    price={set.price}
                    tag={set.tag}
                    thumbnail={set.thumbnail}
                    hoverThumbnail={getHoverImage(set)}
                    index={index}
                    showAddButton
                  />
                ))}
              </div>
            ) : (
              <div className="text-center text-muted-foreground">
                <p>Aktualnie brak dostępnych zestawów.</p>
              </div>
            )}

            <div className="mt-10 text-center">
              <Link
                to="/sets"
                className="inline-flex items-center gap-2 rounded-full border border-gingerbread/30 bg-white px-6 py-3 text-sm sm:text-base font-semibold text-gingerbread shadow-sm transition-all hover:border-gingerbread hover:bg-cream group"
              >
                <span>Zobacz całą ofertę</span>
                <ArrowRight
                  className="transition-transform group-hover:translate-x-1"
                  size={18}
                />
              </Link>
            </div>
          </div>
        </section>

        {/* Dzielnik 2: Oferta -> Jak zamówić */}
        <ScallopDivider fillClassName="fill-cream/70" bgClassName="bg-background" />

        {/* Jak złożyć zapytanie */}
        <section className="relative overflow-hidden bg-cream/70 py-14 md:py-20">
          <SnowfallBackdrop />
          <div className="container relative z-10 mx-auto">
            <div
              ref={stepsRef as React.RefObject<HTMLDivElement>}
              className={`mx-auto mb-10 max-w-2xl text-center transition-all duration-700 ${
                stepsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="font-display text-3xl font-bold sm:text-4xl mb-3">
                Jak zamówić?
              </h2>
              <p className="text-muted-foreground text-pretty">
                Skompletuj listę wzorów i wyślij ją do nas na Instagrama lub e-mail, aby
                potwierdzić wolny termin.
              </p>
            </div>

            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-3">
              {[
                {
                  step: "1",
                  title: "Dodaj wzory do listy",
                  desc: "Wybierz pierniczki w ofercie i ustaw potrzebną liczbę sztuk.",
                  Icon: ClipboardList,
                },
                {
                  step: "2",
                  title: "Skopiuj gotowe zapytanie",
                  desc: "Lista wygeneruje gotowy tekst, który wkleisz w wiadomość do nas.",
                  Icon: Copy,
                },
                {
                  step: "3",
                  title: "Ustalimy termin i detale",
                  desc: "Potwierdzimy dostępność, pakowanie i sposób odbioru lub wysyłki.",
                  Icon: CalendarCheck,
                },
              ].map(({ step, title, desc, Icon }, index) => (
                <div
                  key={step}
                  className={`rounded-2xl border border-gingerbread/15 bg-white p-6 shadow-sm transition-all duration-500 ${
                    stepsVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-6"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gingerbread/10 text-gingerbread">
                      <Icon size={20} />
                    </div>
                    <span className="font-display text-2xl font-bold text-gingerbread/30">
                      0{step}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-1.5">
                    {title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dzielnik 3: Jak zamówić -> Dlaczego nasze pierniczki */}
        <ScallopDivider fillClassName="fill-background" bgClassName="bg-cream/70" />

        {/* Dlaczego warto wybrać nasze pierniczki */}
        <section className="relative overflow-hidden bg-background py-14 md:py-20">
          <CookieBackdrop variant="features" />
          <div className="container relative z-10 mx-auto">
            <div
              ref={servicesRef as React.RefObject<HTMLDivElement>}
              className={`mx-auto mb-10 max-w-2xl text-center transition-all duration-700 ${
                servicesVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="font-display text-3xl font-bold sm:text-4xl mb-3">
                Dlaczego nasze pierniczki?
              </h2>
              <p className="text-muted-foreground text-pretty">
                Dekoracyjne pierniczki robione od podstaw i zdobione lukrem królewskim.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <ServiceCard
                title="Ręczne wykonanie"
                description="Od wyrobienia ciasta po ostatnią kropkę lukru – 100% handmade."
                icon={<HandHeart size={24} />}
                index={0}
              />
              <ServiceCard
                title="Naturalne składniki"
                description="Mąka, jajka, masło, miód naturalny, cukier, soda, kakao i przyprawy korzenne."
                icon={<Leaf size={24} />}
                index={1}
              />
              <ServiceCard
                title="Lukier królewski"
                description="Każdy detal tworzymy lukrem z albuminy, cukru pudru i barwników spożywczych."
                icon={<Brush size={24} />}
                index={2}
              />
              <ServiceCard
                title="Na każdą okazję"
                description="Artykuł dekoracyjny idealny na święta, urodziny, chrzest czy podziękowania."
                icon={<Sparkles size={24} />}
                index={3}
              />
              <ServiceCard
                title="Eleganckie pakowanie"
                description="Celofan lub pudełko prezentowe, przewiązane wstążką i gotowe na prezent."
                icon={<Gift size={24} />}
                index={4}
              />
              <ServiceCard
                title="Bileciki i etykiety"
                description="Możemy dodać naklejkę, bilecik lub etykietę z Twoim tekstem."
                icon={<Tag size={24} />}
                index={5}
              />
            </div>
          </div>
        </section>

        {/* Dzielnik 4: Dlaczego nasze pierniczki -> Poprzednie realizacje */}
        <ScallopDivider fillClassName="fill-cream/60" bgClassName="bg-background" />

        {/* Poprzednie realizacje – skrót do Galerii */}
        <section className="relative overflow-hidden bg-cream/60 py-14 md:py-20">
          <SnowfallBackdrop />
          <div className="container relative z-10 mx-auto">
            <div
              ref={categoriesRef as React.RefObject<HTMLDivElement>}
              className={`mx-auto mb-10 max-w-2xl text-center transition-all duration-700 ${
                categoriesVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="font-display text-3xl font-bold sm:text-4xl mb-3">
                Poprzednie realizacje
              </h2>
              <p className="text-muted-foreground text-pretty">
                Wybrane inspiracje z wcześniejszych okazji.
              </p>
            </div>

            {categoriesLoading ? (
              <div className="flex justify-center py-8">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-gingerbread border-r-transparent" />
              </div>
            ) : categories.length > 0 ? (
              <>
                <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {categories.map((category, index) => {
                    const imageUrls = category.images
                      ? category.images.slice(0, 4).map((img) => img.url)
                      : [];

                    const hasEnoughImages =
                      imageUrls.length >= 4 && new Set(imageUrls).size >= 4;

                    return (
                      <CategoryCard
                        key={`category-${category.id}`}
                        id={category.id}
                        name={category.name}
                        description={category.description}
                        thumbnail={category.thumbnail}
                        index={index}
                        useCollage={hasEnoughImages}
                        collageImages={imageUrls}
                        imageCount={category.images?.length}
                      />
                    );
                  })}
                </div>

                <div className="mt-10 text-center">
                  <Link
                    to="/gallery"
                    className="inline-flex items-center gap-2 rounded-full bg-gingerbread px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-sm transition-all hover:bg-gingerbread-dark hover:shadow group"
                  >
                    <span>Przejdź do galerii</span>
                    <ArrowRight
                      className="transition-transform group-hover:translate-x-1"
                      size={18}
                    />
                  </Link>
                </div>
              </>
            ) : (
              <div className="text-center text-muted-foreground">
                <p>Brak kategorii do wyświetlenia.</p>
              </div>
            )}
          </div>
        </section>

        {/* Dzielnik 5: Poprzednie realizacje -> Social media */}
        <ScallopDivider fillClassName="fill-white" bgClassName="bg-cream/60" />

        {/* Social media */}
        <section className="relative overflow-hidden bg-white py-14 md:py-20">
          <CookieBackdrop variant="social" />
          <div className="relative z-10">
            <SocialMediaBanner />
          </div>
        </section>

        {/* Dzielnik 6: Social media -> Footer */}
        <ScallopDivider fillClassName="fill-cream" bgClassName="bg-white" />
      </div>
    </div>
  );
};

export default Index;