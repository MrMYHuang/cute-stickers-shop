import { useState } from "react";
import type { Sticker } from "../data/stickers";
import { StickerVisual } from "./StickerVisual";

type StickerCardProps = {
  sticker: Sticker;
  isFavorite: boolean;
  onAdd: (sticker: Sticker) => void;
  onToggleFavorite: (id: string) => void;
};

export function StickerCard({
  sticker,
  isFavorite,
  onAdd,
  onToggleFavorite,
}: StickerCardProps) {
  const [isBouncing, setIsBouncing] = useState(false);

  const handleAdd = () => {
    onAdd(sticker);
    setIsBouncing(true);
    window.setTimeout(() => setIsBouncing(false), 420);
  };

  return (
    <article className={`sticker-card ${isBouncing ? "bounce" : ""}`}>
      <button
        className={`favorite-button ${isFavorite ? "active" : ""}`}
        type="button"
        onClick={() => onToggleFavorite(sticker.id)}
        aria-label={
          isFavorite
            ? `Remove ${sticker.name} from favorites`
            : `Add ${sticker.name} to favorites`
        }
      >
        ♥
      </button>
      <div className="sticker-image-wrap">
        <StickerVisual id={sticker.id} label={sticker.name} />
      </div>
      <div className="sticker-info">
        <h3>{sticker.name}</h3>
        <p>${sticker.price.toFixed(2)}</p>
      </div>
      <button className="gradient-button full-width" type="button" onClick={handleAdd}>
        Add to Cart
      </button>
    </article>
  );
}
