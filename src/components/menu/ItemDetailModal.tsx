"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { MenuItem, DietaryTag, DIETARY_TAG_LABELS, DIETARY_TAG_COLORS } from "@/types/menu";
import { formatPrice } from "@/lib/format";

interface ItemDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

const ANVISA_ALLERGEN_LABELS: Record<string, string> = {
  glúten: "Glúten",
  crustáceos: "Crustáceos",
  ovos: "Ovos",
  peixes: "Peixes",
  amendoim: "Amendoim",
  soja: "Soja",
  leite: "Leite",
  nozes: "Nozes",
  aipo: "Aipo",
  mostarda: "Mostarda",
  gergelim: "Gergelim",
  sulfitos: "Sulfitos",
  tremoço: "Tremoço",
  moluscos: "Moluscos",
};

export default function ItemDetailModal({ item, onClose }: ItemDetailModalProps) {
  const isOpen = item !== null;
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!item) return null;

  const allergenLabel = (key: string) => ANVISA_ALLERGEN_LABELS[key] ?? key;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label={`Detalhes: ${item.name}`}
      data-testid="item-detail-modal"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
        data-testid="modal-backdrop"
      />

      {/* Modal content */}
      <div
        className="relative w-full md:max-w-lg bg-white rounded-t-2xl md:rounded-2xl shadow-xl max-h-[90dvh] flex flex-col overflow-hidden"
        data-testid="modal-content"
      >
        {/* Drag handle (mobile) */}
        <div className="flex justify-center pt-3 pb-1 md:hidden" aria-hidden="true">
          <div className="w-10 h-1 bg-gray-300 rounded-full" />
        </div>

        {/* Close button */}
        <button
          ref={closeButtonRef}
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center bg-white/90 rounded-full text-gray-600 hover:bg-gray-100 transition-colors"
          aria-label="Fechar detalhes"
          data-testid="modal-close-button"
        >
          ✕
        </button>

        {/* Scrollable body */}
        <div className="overflow-y-auto flex-1">
          {/* Hero image */}
          <div className="relative w-full h-52 bg-gray-100 flex-shrink-0">
            {item.image_url ? (
              <Image
                src={item.image_url}
                alt={item.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 512px"
                priority
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center text-6xl"
                aria-label="Sem imagem"
                data-testid="detail-image-placeholder"
              >
                🍴
              </div>
            )}
            {!item.available && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <span className="bg-white text-gray-800 font-semibold px-4 py-2 rounded-full text-sm">
                  Indisponível no momento
                </span>
              </div>
            )}
          </div>

          {/* Info section */}
          <div className="px-4 py-4 space-y-4">
            {/* Name + price */}
            <div className="flex items-start justify-between gap-3">
              <h2
                className="text-xl font-bold text-gray-900 leading-tight"
                data-testid="detail-name"
              >
                {item.name}
              </h2>
              <span
                className="flex-shrink-0 text-lg font-bold text-green-700"
                data-testid="detail-price"
              >
                {formatPrice(item.price)}
              </span>
            </div>

            {/* Dietary tags */}
            {item.tags.length > 0 && (
              <div className="flex flex-wrap gap-2" data-testid="detail-dietary-tags">
                {item.tags.map((tag: DietaryTag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                    style={{ backgroundColor: DIETARY_TAG_COLORS[tag] }}
                    data-testid={`dietary-tag-${tag}`}
                  >
                    {DIETARY_TAG_LABELS[tag]}
                  </span>
                ))}
              </div>
            )}

            {/* Calories */}
            {item.calories !== undefined && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span aria-hidden="true">🔥</span>
                <span data-testid="detail-calories">{item.calories} kcal</span>
              </div>
            )}

            {/* Full description */}
            <p
              className="text-sm text-gray-600 leading-relaxed"
              data-testid="detail-description"
            >
              {item.full_description ?? item.description}
            </p>

            {/* Ingredients */}
            {item.ingredients && item.ingredients.length > 0 && (
              <section aria-label="Ingredientes">
                <h3 className="text-sm font-semibold text-gray-900 mb-2">Ingredientes</h3>
                <p
                  className="text-sm text-gray-600 leading-relaxed"
                  data-testid="detail-ingredients"
                >
                  {item.ingredients.join(", ")}
                </p>
              </section>
            )}

            {/* Allergens */}
            {item.allergens !== undefined && (
              <section aria-label="Alérgenos">
                <h3 className="text-sm font-semibold text-gray-900 mb-2">Alérgenos</h3>
                {item.allergens.length === 0 ? (
                  <p
                    className="text-sm text-gray-500"
                    data-testid="detail-allergens-none"
                  >
                    Não contém alérgenos declarados.
                  </p>
                ) : (
                  <div
                    className="flex flex-wrap gap-2"
                    data-testid="detail-allergens"
                  >
                    {item.allergens.map((a) => (
                      <span
                        key={a}
                        className="px-2 py-1 bg-amber-50 border border-amber-200 text-amber-800 text-xs rounded-md font-medium"
                        data-testid={`allergen-${a}`}
                      >
                        ⚠️ {allergenLabel(a)}
                      </span>
                    ))}
                  </div>
                )}
              </section>
            )}
          </div>
        </div>

        {/* Action button — sticky footer */}
        <div className="px-4 py-4 border-t border-gray-100 bg-white">
          <button
            disabled={!item.available}
            className={`w-full py-3 rounded-xl font-semibold text-sm transition-colors ${
              item.available
                ? "bg-green-700 text-white hover:bg-green-800 active:bg-green-900"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
            aria-disabled={!item.available}
            data-testid="detail-action-button"
          >
            {item.available ? "Adicionar ao pedido" : "Item indisponível no momento"}
          </button>
        </div>
      </div>
    </div>
  );
}
