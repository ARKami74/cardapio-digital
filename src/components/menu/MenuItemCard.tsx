import Image from "next/image";
import { MenuItem } from "@/types/menu";
import { formatPrice } from "@/lib/format";

interface MenuItemCardProps {
  item: MenuItem;
  onClick?: (item: MenuItem) => void;
}

export default function MenuItemCard({ item, onClick }: MenuItemCardProps) {
  return (
    <div
      className={`flex gap-3 p-3 rounded-lg border bg-white transition-opacity ${
        !item.available ? "opacity-50" : ""
      } ${onClick ? "cursor-pointer hover:shadow-md active:scale-[0.99] transition-all" : ""}`}
      data-testid="menu-item-card"
      data-available={item.available}
      onClick={onClick ? () => onClick(item) : undefined}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === "Enter" || e.key === " ") onClick(item); } : undefined}
      aria-label={onClick ? `Ver detalhes de ${item.name}` : undefined}
    >
      <div className="relative w-20 h-20 flex-shrink-0 rounded-md overflow-hidden bg-gray-100">
        {item.image_url ? (
          <Image
            src={item.image_url}
            alt={item.name}
            fill
            className="object-cover"
            loading="lazy"
            sizes="80px"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center text-2xl"
            aria-label="Sem imagem"
            data-testid="image-placeholder"
          >
            🍴
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-gray-900 text-sm leading-snug">{item.name}</h3>
          {!item.available && (
            <span
              className="flex-shrink-0 text-xs font-medium bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full"
              data-testid="unavailable-badge"
            >
              Indisponível
            </span>
          )}
        </div>
        <p className="text-xs text-gray-500 mt-1 line-clamp-2">{item.description}</p>
        <p className="text-sm font-bold text-green-700 mt-2">{formatPrice(item.price)}</p>
      </div>
    </div>
  );
}
