"use client";

import { useState } from "react";
import { MenuCategory, MenuItem } from "@/types/menu";
import MenuItemCard from "./MenuItemCard";

interface CategoryListProps {
  categories: MenuCategory[];
  onItemClick?: (item: MenuItem) => void;
}

export default function CategoryList({ categories, onItemClick }: CategoryListProps) {
  const [activeCategory, setActiveCategory] = useState<string>(
    categories[0]?.id ?? ""
  );

  const activeItems =
    categories.find((c) => c.id === activeCategory)?.items ?? [];

  return (
    <div>
      {/* Tabs de categorias */}
      <div
        className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
        role="tablist"
        aria-label="Categorias do cardápio"
      >
        {categories.map((category) => (
          <button
            key={category.id}
            role="tab"
            aria-selected={activeCategory === category.id}
            aria-controls={`panel-${category.id}`}
            onClick={() => setActiveCategory(category.id)}
            className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeCategory === category.id
                ? "bg-green-700 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            <span aria-hidden="true">{category.icon}</span>
            {category.name}
          </button>
        ))}
      </div>

      {/* Lista de itens */}
      <div
        id={`panel-${activeCategory}`}
        role="tabpanel"
        aria-label={categories.find((c) => c.id === activeCategory)?.name}
        className="mt-4 flex flex-col gap-3"
        data-testid="category-items"
      >
        {activeItems.length === 0 ? (
          <p className="text-center text-gray-400 py-8">
            Nenhum item nesta categoria.
          </p>
        ) : (
          activeItems.map((item) => (
            <MenuItemCard key={item.id} item={item} onClick={onItemClick} />
          ))
        )}
      </div>
    </div>
  );
}
