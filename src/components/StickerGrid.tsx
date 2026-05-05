import type { Sticker } from "../data/stickers";
import { StickerCard } from "./StickerCard";

type StickerGridProps = {
  stickers: Sticker[];
  favorites: string[];
  onAdd: (sticker: Sticker) => void;
  onToggleFavorite: (id: string) => void;
};

export function StickerGrid({
  stickers,
  favorites,
  onAdd,
  onToggleFavorite,
}: StickerGridProps) {
  if (stickers.length === 0) {
    return (
      <div className="empty-state">
        <span aria-hidden="true">🔎</span>
        No stickers matched your search.
      </div>
    );
  }

  return (
    <div className="sticker-grid">
      {stickers.map((sticker) => (
        <StickerCard
          key={sticker.id}
          sticker={sticker}
          isFavorite={favorites.includes(sticker.id)}
          onAdd={onAdd}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
