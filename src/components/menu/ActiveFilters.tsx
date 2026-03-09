"use client";

import { Category, DietaryTag, DIETARY_TAG_LABELS } from "@/types/menu";

interface ChipProps {
  label: string;
  onRemove: () => void;
}

function Chip({ label, onRemove }: ChipProps) {
  return (
    <span
      className="inline-flex items-center gap-1 px-2.5 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium"
      data-testid="filter-chip"
    >
      {label}
      <button
        onClick={onRemove}
        aria-label={`Remover filtro: ${label}`}
        className="ml-0.5 hover:text-green-600 focus:outline-none"
        data-testid="chip-remove"
      >
        ✕
      </button>
    </span>
  );
}

interface ActiveFiltersProps {
  query: string;
  selectedCategory: string;
  selectedTags: DietaryTag[];
  priceMin: string;
  priceMax: string;
  categories: Category[];
  onClearQuery: () => void;
  onClearCategory: () => void;
  onRemoveTag: (tag: DietaryTag) => void;
  onClearPrice: () => void;
  onClearAll: () => void;
}

export default function ActiveFilters({
  query,
  selectedCategory,
  selectedTags,
  priceMin,
  priceMax,
  categories,
  onClearQuery,
  onClearCategory,
  onRemoveTag,
  onClearPrice,
  onClearAll,
}: ActiveFiltersProps) {
  const categoryName = categories.find((c) => c.id === selectedCategory)?.name;

  const priceLabel = (() => {
    if (priceMin && priceMax) return `R$ ${priceMin} – R$ ${priceMax}`;
    if (priceMin) return `A partir de R$ ${priceMin}`;
    if (priceMax) return `Até R$ ${priceMax}`;
    return null;
  })();

  const chips: React.ReactNode[] = [];

  if (query.length >= 2) {
    chips.push(<Chip key="query" label={`"${query}"`} onRemove={onClearQuery} />);
  }

  if (selectedCategory && categoryName) {
    chips.push(
      <Chip key="category" label={categoryName} onRemove={onClearCategory} />
    );
  }

  for (const tag of selectedTags) {
    chips.push(
      <Chip
        key={tag}
        label={DIETARY_TAG_LABELS[tag]}
        onRemove={() => onRemoveTag(tag)}
      />
    );
  }

  if (priceLabel) {
    chips.push(<Chip key="price" label={priceLabel} onRemove={onClearPrice} />);
  }

  if (chips.length === 0) return null;

  return (
    <div
      className="flex flex-wrap items-center gap-2 mt-3"
      data-testid="active-filters"
      aria-label="Filtros ativos"
    >
      {chips}
      <button
        onClick={onClearAll}
        className="text-xs text-gray-500 hover:text-gray-700 underline ml-1"
        data-testid="clear-all-filters"
      >
        Limpar todos
      </button>
    </div>
  );
}
