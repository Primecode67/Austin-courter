import CollectionPage from "../components/CollectionPage.jsx";
import { menCategories, products } from "../data/products.js";

function Men({ onAdd, favorites, onToggleFavorite }) {
  const mensProducts = products.filter((product) => product.collection === "men");

  return (
    <CollectionPage
      title="Men"
      description="Modern essentials, considered in every detail. Build a wardrobe that feels like your own."
      products={mensProducts}
      categories={menCategories}
      onAdd={onAdd}
      favorites={favorites}
      onToggleFavorite={onToggleFavorite}
      horizontalGallery
    />
  );
}

export default Men;
