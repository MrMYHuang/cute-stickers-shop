import { useMemo, useState } from "react";
import { StickerGrid } from "../components/StickerGrid";
import { useCart } from "../context/CartContext";
import { stickers } from "../data/stickers";

export function CatalogPage() {
  const { addItem } = useCart();
  const [searchTerm, setSearchTerm] = useState("");
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const savedFavorites = window.localStorage.getItem("cute-sticker-favorites");
      return savedFavorites ? (JSON.parse(savedFavorites) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const filteredStickers = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return stickers.filter((sticker) => {
      const matchesQuery = sticker.name.toLowerCase().includes(query);
      const matchesFavorite = !showFavoritesOnly || favorites.includes(sticker.id);
      return matchesQuery && matchesFavorite;
    });
  }, [favorites, searchTerm, showFavoritesOnly]);

  const toggleFavorite = (id: string) => {
    setFavorites((currentFavorites) => {
      const nextFavorites = currentFavorites.includes(id)
        ? currentFavorites.filter((favoriteId) => favoriteId !== id)
        : [...currentFavorites, id];

      window.localStorage.setItem(
        "cute-sticker-favorites",
        JSON.stringify(nextFavorites),
      );

      return nextFavorites;
    });
  };

  return (
    <main className="page fade-in" id="catalog">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">New sparkle drop</span>
          <h1>Cute stickers for laptops, journals, lockers, and daydreams.</h1>
          <p>
            Pick a tiny bundle of shiny joy, add favorites, and check out in a
            pretend payment flow made for playful shopping.
          </p>
        </div>
        <div className="hero-sticker-stack" aria-hidden="true">
          <span>🦄</span>
          <span>🧋</span>
          <span>🍓</span>
          <span>⭐</span>
        </div>
      </section>

      <section className="catalog-tools" aria-label="Catalog filters">
        <label className="search-box">
          <span>Search</span>
          <input
            type="search"
            value={searchTerm}
            placeholder="Try unicorn, cat, star..."
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </label>
        <button
          className={`pill-toggle ${showFavoritesOnly ? "active" : ""}`}
          type="button"
          onClick={() => setShowFavoritesOnly((value) => !value)}
        >
          ♥ Favorites
        </button>
      </section>

      <StickerGrid
        stickers={filteredStickers}
        favorites={favorites}
        onAdd={addItem}
        onToggleFavorite={toggleFavorite}
      />
    </main>
  );
}
