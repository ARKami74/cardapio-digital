import { NextRequest, NextResponse } from "next/server";
import { menuItems } from "@/data/menu-data";
import { filterMenuItems } from "@/lib/menu-filter";
import { DietaryTag, SearchFilters, SearchResponse } from "@/types/menu";

export async function GET(request: NextRequest): Promise<NextResponse<SearchResponse>> {
  const { searchParams } = request.nextUrl;

  const filters: SearchFilters = {};

  const q = searchParams.get("q");
  if (q) filters.q = q;

  const category = searchParams.get("category");
  if (category) filters.category = category;

  const tagsParam = searchParams.get("tags");
  if (tagsParam) {
    filters.tags = tagsParam.split(",").filter(Boolean) as DietaryTag[];
  }

  const priceMinParam = searchParams.get("price_min");
  if (priceMinParam) {
    const parsed = parseInt(priceMinParam, 10);
    if (!isNaN(parsed)) filters.price_min = parsed;
  }

  const priceMaxParam = searchParams.get("price_max");
  if (priceMaxParam) {
    const parsed = parseInt(priceMaxParam, 10);
    if (!isNaN(parsed)) filters.price_max = parsed;
  }

  const items = filterMenuItems(menuItems, filters);

  return NextResponse.json({ items, total: items.length });
}
