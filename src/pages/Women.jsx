import CollectionPage from "../components/CollectionPage.jsx";
import { products, womenCategories } from "../data/products.js";

function Women({ onAdd, favorites, onToggleFavorite }) {
  const womensProducts = products.filter((product) => product.collection === "women");

  return (
    <CollectionPage
      title="Women"
      description="A thoughtful edit of modern shapes and everyday pieces, made to move with you."
      products={womensProducts}
      categories={womenCategories}
      onAdd={onAdd}
      favorites={favorites}
      onToggleFavorite={onToggleFavorite}
    />
  );
}

export default Women;
