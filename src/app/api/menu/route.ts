import { NextResponse } from "next/server";
import { categories, menuItems } from "@/data/menu-data";
import { MenuCategory, MenuResponse } from "@/types/menu";

const CACHE_MAX_AGE = 60; // 60 segundos de cache

export async function GET(): Promise<NextResponse<MenuResponse>> {
  const menuCategories: MenuCategory[] = categories
    .sort((a, b) => a.order - b.order)
    .map((category) => ({
      ...category,
      items: menuItems.filter((item) => item.category_id === category.id),
    }));

  return NextResponse.json(
    { categories: menuCategories },
    {
      headers: {
        "Cache-Control": `public, s-maxage=${CACHE_MAX_AGE}, stale-while-revalidate=300`,
      },
    }
  );
}
