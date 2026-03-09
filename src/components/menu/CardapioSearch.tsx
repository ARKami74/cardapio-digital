"use client";

import { useState, useEffect, useCallback } from "react";
import { MenuCategory, MenuItem, DietaryTag, Category, SearchResponse } from "@/types/menu";
import SearchBar from "./SearchBar";
import FilterPanel from "./FilterPanel";
import ActiveFilters from "./ActiveFilters";
import CategoryList from "./CategoryList";
import MenuItemCard from "./MenuItemCard";
import ItemDetailModal from "./ItemDetailModal";

interface CardapioSearchProps {
  categories: MenuCategory[];
}

export default function CardapioSearch({ categories }: CardapioSearchProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedTags, setSelectedTags] = useState<DietaryTag[]>([]);
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [results, setResults] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const handleItemClick = useCallback((item: MenuItem) => {
    setSelectedItem(item);
  }, []);

  const handleModalClose = useCallback(() => {
    setSelectedItem(null);
  }, []);

  const isSearchMode =
    query.length >= 2 ||
    !!selectedCategory ||
    selectedTags.length > 0 ||
    !!priceMin ||
    !!priceMax;

  const tagsKey = selectedTags.join(",");

  useEffect(() => {
    const active =
      query.length >= 2 ||
      !!selectedCategory ||
      tagsKey.length > 0 ||
      !!priceMin ||
      !!priceMax;

    if (!active) {
      setResults([]);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    const params = new URLSearchParams();
    if (query.length >= 2) params.set("q", query);
    if (selectedCategory) params.set("category", selectedCategory);
    if (tagsKey) params.set("tags", tagsKey);
    if (priceMin) {
      params.set("price_min", String(Math.round(parseFloat(priceMin) * 100)));
    }
    if (priceMax) {
      params.set("price_max", String(Math.round(parseFloat(priceMax) * 100)));
    }

    fetch(`/api/menu/search?${params}`)
      .then((res) => {
        if (!res.ok) throw new Error("Search failed");
        return res.json();
      })
      .then((data: SearchResponse) => {
        if (!cancelled) {
          setResults(data.items);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [query, selectedCategory, tagsKey, priceMin, priceMax]);

  function handleClearAll() {
    setQuery("");
    setSelectedCategory("");
    setSelectedTags([]);
    setPriceMin("");
    setPriceMax("");
  }

  const categoryList: Category[] = categories.map(({ id, name, order, icon }) => ({
    id,
    name,
    order,
    icon,
  }));

  return (
    <>
    <ItemDetailModal item={selectedItem} onClose={handleModalClose} />
    <div>
      <SearchBar value={query} onChange={setQuery} />

      <FilterPanel
        categories={categoryList}
        selectedCategory={selectedCategory}
        selectedTags={selectedTags}
        priceMin={priceMin}
        priceMax={priceMax}
        onCategoryChange={setSelectedCategory}
        onTagsChange={setSelectedTags}
        onPriceMinChange={setPriceMin}
        onPriceMaxChange={setPriceMax}
      />

      <ActiveFilters
        query={query}
        selectedCategory={selectedCategory}
        selectedTags={selectedTags}
        priceMin={priceMin}
        priceMax={priceMax}
        categories={categoryList}
        onClearQuery={() => setQuery("")}
        onClearCategory={() => setSelectedCategory("")}
        onRemoveTag={(tag) => setSelectedTags((prev) => prev.filter((t) => t !== tag))}
        onClearPrice={() => {
          setPriceMin("");
          setPriceMax("");
        }}
        onClearAll={handleClearAll}
      />

      {isSearchMode ? (
        <div className="mt-4">
          {loading ? (
            <div
              className="flex justify-center py-12"
              aria-live="polite"
              aria-busy="true"
            >
              <span className="text-gray-400 text-sm">Buscando...</span>
            </div>
          ) : results.length > 0 ? (
            <div className="flex flex-col gap-3" data-testid="search-results">
              {results.map((item) => (
                <MenuItemCard key={item.id} item={item} onClick={handleItemClick} />
              ))}
            </div>
          ) : (
            <div
              className="flex flex-col items-center py-16 gap-4 text-center"
              data-testid="empty-state"
            >
              <span className="text-4xl" aria-hidden="true">
                🔍
              </span>
              <p className="text-gray-500 text-sm">
                Nenhum prato encontrado com esses filtros.
              </p>
              <button
                onClick={handleClearAll}
                className="px-4 py-2 bg-green-700 text-white rounded-full text-sm font-medium hover:bg-green-800 transition-colors"
                data-testid="clear-filters-button"
              >
                Limpar filtros
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-4">
          <CategoryList categories={categories} onItemClick={handleItemClick} />
        </div>
      )}
    </div>
    </>
  );
}
