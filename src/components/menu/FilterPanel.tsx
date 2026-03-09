"use client";

import { useState } from "react";
import { Category, DietaryTag, DIETARY_TAG_LABELS } from "@/types/menu";

const ALL_TAGS: DietaryTag[] = ["vegetariano", "vegano", "sem_gluten", "sem_lactose"];

interface FilterPanelProps {
  categories: Category[];
  selectedCategory: string;
  selectedTags: DietaryTag[];
  priceMin: string;
  priceMax: string;
  onCategoryChange: (category: string) => void;
  onTagsChange: (tags: DietaryTag[]) => void;
  onPriceMinChange: (value: string) => void;
  onPriceMaxChange: (value: string) => void;
}

export default function FilterPanel({
  categories,
  selectedCategory,
  selectedTags,
  priceMin,
  priceMax,
  onCategoryChange,
  onTagsChange,
  onPriceMinChange,
  onPriceMaxChange,
}: FilterPanelProps) {
  const [open, setOpen] = useState(false);

  const filterCount = [selectedCategory, ...selectedTags, priceMin, priceMax].filter(
    Boolean
  ).length;
  const hasFilters = filterCount > 0;

  function handleTagChange(tag: DietaryTag, checked: boolean) {
    if (checked) {
      onTagsChange([...selectedTags, tag]);
    } else {
      onTagsChange(selectedTags.filter((t) => t !== tag));
    }
  }

  return (
    <div className="mt-3" data-testid="filter-panel">
      {/* Mobile toggle */}
      <button
        className="md:hidden w-full flex items-center justify-between px-3 py-2 bg-gray-100 rounded-lg text-sm font-medium text-gray-700"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="filter-content"
      >
        <span>Filtros{hasFilters ? ` (${filterCount})` : ""}</span>
        <span aria-hidden="true">{open ? "▲" : "▼"}</span>
      </button>

      {/* Filter content — hidden on mobile until toggled, always visible on desktop */}
      <div
        id="filter-content"
        className={`${open ? "block" : "hidden"} md:block mt-2 p-3 bg-gray-50 rounded-lg border border-gray-100`}
      >
        <div className="flex flex-col gap-4 md:flex-row md:flex-wrap md:gap-6">
          {/* Category filter */}
          <div className="flex-1 min-w-[160px]">
            <label
              htmlFor="category-select"
              className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide"
            >
              Categoria
            </label>
            <select
              id="category-select"
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="w-full text-sm rounded-md border border-gray-200 bg-white px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-green-500"
              data-testid="category-select"
            >
              <option value="">Todas as categorias</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.icon} {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Dietary tags filter */}
          <div>
            <p className="text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
              Restrições Alimentares
            </p>
            <div className="flex flex-wrap gap-2">
              {ALL_TAGS.map((tag) => (
                <label
                  key={tag}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer border transition-colors ${
                    selectedTags.includes(tag)
                      ? "bg-green-100 border-green-400 text-green-800"
                      : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={selectedTags.includes(tag)}
                    onChange={(e) => handleTagChange(tag, e.target.checked)}
                    data-testid={`tag-checkbox-${tag}`}
                  />
                  {DIETARY_TAG_LABELS[tag]}
                </label>
              ))}
            </div>
          </div>

          {/* Price range filter */}
          <div className="flex-1 min-w-[200px]">
            <p className="text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
              Faixa de Preço (R$)
            </p>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="Mín"
                value={priceMin}
                onChange={(e) => onPriceMinChange(e.target.value)}
                className="w-full text-sm rounded-md border border-gray-200 bg-white px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-green-500"
                aria-label="Preço mínimo em reais"
                data-testid="price-min-input"
              />
              <span className="text-gray-400 text-sm flex-shrink-0">–</span>
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="Máx"
                value={priceMax}
                onChange={(e) => onPriceMaxChange(e.target.value)}
                className="w-full text-sm rounded-md border border-gray-200 bg-white px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-green-500"
                aria-label="Preço máximo em reais"
                data-testid="price-max-input"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
