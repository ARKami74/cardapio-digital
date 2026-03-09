import { MenuResponse } from "@/types/menu";
import CardapioSearch from "@/components/menu/CardapioSearch";

export const dynamic = "force-dynamic";

async function getMenu(): Promise<MenuResponse> {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/menu`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error("Falha ao carregar o cardápio");
  }

  return res.json();
}

export default async function CardapioPage() {
  const { categories } = await getMenu();

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="sticky top-0 bg-white shadow-sm z-10 px-4 py-3">
        <h1 className="text-xl font-bold text-gray-900">🍽️ Cardápio Digital</h1>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-4">
        {categories.length === 0 ? (
          <p className="text-center text-gray-400 py-16">
            Cardápio temporariamente indisponível.
          </p>
        ) : (
          <CardapioSearch categories={categories} />
        )}
      </div>
    </main>
  );
}
