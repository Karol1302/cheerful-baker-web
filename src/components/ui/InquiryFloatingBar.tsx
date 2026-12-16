import { ClipboardList } from "lucide-react";
import { useInquiry } from "@/context/InquiryContext";

const InquiryFloatingBar = () => {
  const { totalCount, estimatedTotal, setDrawerOpen } = useInquiry();

  if (totalCount === 0) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-40 flex justify-center sm:left-auto sm:right-6 sm:bottom-6 pointer-events-none">
      <button
        type="button"
        onClick={() => setDrawerOpen(true)}
        className="pointer-events-auto flex w-full max-w-md items-center justify-between gap-2 rounded-full bg-gingerbread px-4 py-3 text-white shadow-xl transition-all duration-300 hover:bg-gingerbread-dark hover:scale-[1.02] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gingerbread sm:w-auto sm:gap-3 sm:px-5"
      >
        <span className="flex items-center gap-2 whitespace-nowrap text-sm font-medium">
          <span className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/20">
            <ClipboardList size={15} />
          </span>
          <span>Zapytanie</span>
          <span className="rounded-full bg-white px-2 py-0.5 text-xs font-bold text-gingerbread-dark">
            {totalCount}
          </span>
        </span>
        <span className="whitespace-nowrap text-xs sm:text-sm font-semibold text-cream">
          {estimatedTotal > 0 ? `ok. ${Math.round(estimatedTotal)} zł · ` : ""}
          Wyślij →
        </span>
      </button>
    </div>
  );
};

export default InquiryFloatingBar;