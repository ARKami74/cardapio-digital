import { NextResponse } from "next/server";
import { menuItems } from "@/data/menu-data";
import { MenuItem } from "@/types/menu";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(
  _request: Request,
  { params }: RouteParams
): Promise<NextResponse<MenuItem | { error: string }>> {
  const { id } = await params;
  const item = menuItems.find((i) => i.id === id);

  if (!item) {
    return NextResponse.json({ error: "Item não encontrado" }, { status: 404 });
  }

  return NextResponse.json(item);
}
