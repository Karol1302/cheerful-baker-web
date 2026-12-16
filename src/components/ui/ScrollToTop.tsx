import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { useInquiry } from "@/context/InquiryContext";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { totalCount } = useInquiry();

  const toggleVisibility = () => {
    setIsVisible(window.scrollY > 300);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <div
      className={`fixed right-4 z-40 transition-all duration-300 sm:right-6 ${
        totalCount > 0 ? "bottom-24 sm:bottom-24" : "bottom-6"
      } ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-8 pointer-events-none"
      }`}
    >
      <button
        onClick={scrollToTop}
        className="bg-gingerbread/90 backdrop-blur text-white p-3 rounded-full shadow-lg hover:bg-gingerbread-dark hover:shadow-xl transition-all duration-300 transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gingerbread"
        aria-label="Wróć na górę strony"
      >
        <ArrowUp size={20} />
      </button>
    </div>
  );
};

export default ScrollToTop;