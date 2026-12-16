import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import type { OfferTag } from "@/utils/setsLoader";

export interface InquiryItem {
  id: string;
  name: string;
  price: string;
  priceValue: number | null;
  thumbnail: string;
  tag: OfferTag;
  quantity: number;
}

export interface InquiryDetails {
  note: string;
}

export interface AddInquiryPayload {
  id: string;
  name: string;
  price: string;
  thumbnail: string;
  tag: OfferTag;
}

interface InquiryContextValue {
  items: InquiryItem[];
  details: InquiryDetails;
  isDrawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  addItem: (item: AddInquiryPayload, quantity?: number) => void;
  setQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearItems: () => void;
  updateDetails: (patch: Partial<InquiryDetails>) => void;
  getItemQuantity: (id: string) => number;
  totalCount: number;
  estimatedTotal: number;
  hasUnpricedItems: boolean;
  buildMessageText: (customItems?: InquiryItem[], customDetails?: Partial<InquiryDetails>) => string;
}

const STORAGE_KEY = "pierniczki_kim_inquiry_v2";

const DEFAULT_DETAILS: InquiryDetails = {
  note: "",
};

export function parsePriceValue(priceText: string): number | null {
  const normalized = priceText.replace(",", ".");
  const match = normalized.match(/\d+(?:\.\d+)?/);
  if (!match) return null;
  const parsed = Number(match[0]);
  return Number.isFinite(parsed) ? parsed : null;
}

export function formatInquiryMessage(
  items: InquiryItem[],
  details: InquiryDetails
): string {
  const lines: string[] = [
    "Dzień dobry! Chcę zapytać o możliwość wykonania i termin:",
    "",
  ];

  if (items.length > 0) {
    let sum = 0;
    let hasMissing = false;

    for (const item of items) {
      const unitLabel = item.price ? ` (${item.price})` : "";
      const lineTotal =
        item.priceValue !== null ? ` = ${Math.round(item.priceValue * item.quantity)} zł` : "";
      if (item.priceValue !== null) {
        sum += item.priceValue * item.quantity;
      } else {
        hasMissing = true;
      }
      lines.push(`• ${item.name} × ${item.quantity} szt.${unitLabel}${lineTotal}`);
    }

    if (sum > 0) {
      lines.push(
        "",
        `Orientacyjnie razem: ${Math.round(sum)} zł${hasMissing ? "+" : ""}`
      );
    }
  } else {
    lines.push("• Indywidualne zamówienie pierniczków");
  }

  if (details.note.trim()) {
    lines.push("", `Termin / uwagi: ${details.note.trim()}`);
  }

  lines.push("", "Proszę o informację o dostępności terminu. Pozdrawiam!");
  return lines.join("\n");
}

const InquiryContext = createContext<InquiryContextValue | null>(null);

export const InquiryProvider = ({ children }: { children: React.ReactNode }) => {
  const [items, setItems] = useState<InquiryItem[]>([]);
  const [details, setDetails] = useState<InquiryDetails>(DEFAULT_DETAILS);
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.items)) setItems(parsed.items);
        if (parsed.details && typeof parsed.details.note === "string") {
          setDetails({ note: parsed.details.note });
        }
      }
    } catch {
      // Ignore invalid local storage state
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, details }));
    } catch {
      // Ignore quota errors
    }
  }, [items, details, hydrated]);

  const addItem = (payload: AddInquiryPayload, quantity = 1) => {
    const safeQty = Math.max(1, Math.round(quantity));
    setItems((prev) => {
      const existing = prev.find((item) => item.id === payload.id);
      if (existing) {
        return prev.map((item) =>
          item.id === payload.id
            ? { ...item, quantity: item.quantity + safeQty }
            : item
        );
      }
      return [
        ...prev,
        {
          ...payload,
          priceValue: parsePriceValue(payload.price),
          quantity: safeQty,
        },
      ];
    });

    toast.success(`Dodano „${payload.name}” (${safeQty} szt.)`, {
      action: {
        label: "Zobacz listę",
        onClick: () => setDrawerOpen(true),
      },
    });
  };

  const setQuantity = (id: string, quantity: number) => {
    const nextQty = Math.round(quantity);
    if (nextQty <= 0) {
      setItems((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: nextQty } : item))
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearItems = () => {
    setItems([]);
    setDetails(DEFAULT_DETAILS);
  };

  const updateDetails = (patch: Partial<InquiryDetails>) => {
    setDetails((prev) => ({ ...prev, ...patch }));
  };

  const getItemQuantity = (id: string) =>
    items.find((item) => item.id === id)?.quantity ?? 0;

  const { totalCount, estimatedTotal, hasUnpricedItems } = useMemo(() => {
    let count = 0;
    let sum = 0;
    let unpriced = false;
    for (const item of items) {
      count += item.quantity;
      if (item.priceValue !== null) {
        sum += item.priceValue * item.quantity;
      } else {
        unpriced = true;
      }
    }
    return { totalCount: count, estimatedTotal: sum, hasUnpricedItems: unpriced };
  }, [items]);

  const buildMessageText = (
    customItems?: InquiryItem[],
    customDetails?: Partial<InquiryDetails>
  ) => {
    return formatInquiryMessage(customItems ?? items, {
      ...details,
      ...customDetails,
    });
  };

  return (
    <InquiryContext.Provider
      value={{
        items,
        details,
        isDrawerOpen,
        setDrawerOpen,
        addItem,
        setQuantity,
        removeItem,
        clearItems,
        updateDetails,
        getItemQuantity,
        totalCount,
        estimatedTotal,
        hasUnpricedItems,
        buildMessageText,
      }}
    >
      {children}
    </InquiryContext.Provider>
  );
};

export const useInquiry = () => {
  const ctx = useContext(InquiryContext);
  if (!ctx) {
    throw new Error("useInquiry must be used within InquiryProvider");
  }
  return ctx;
};