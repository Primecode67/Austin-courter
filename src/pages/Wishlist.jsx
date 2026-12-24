import { Link } from "react-router-dom";
import ProductGrid from "../components/ProductGrid.jsx";
import { products } from "../data/products.js";

function Wishlist({ favorites, onAdd, onToggleFavorite }) {
  const savedProducts = products.filter((product) =>
    favorites.includes(product.id),
  );

  if (savedProducts.length === 0) {
    return (
      <section className="px-6 py-24 text-center sm:py-32">
        <p className="mb-3 text-[10px] tracking-[0.2em] text-[#77736d] uppercase">
          AustinVal Interprise
        </p>
        <h1 className="font-display text-3xl font-light">Your wishlist is empty.</h1>
        <p className="mt-4 text-sm text-[#77736d]">
          Save the pieces you love and find them here.
        </p>
        <Link
          className="mt-8 inline-block bg-ink px-6 py-3 text-[10px] tracking-[0.15em] text-white uppercase"
          to="/men"
        >
          Explore the collection
        </Link>
      </section>
    );
  }

  return (
    <section className="px-[6%] py-12 sm:py-20">
      <p className="mb-3 text-[10px] tracking-[0.2em] text-[#77736d] uppercase">
        Saved for later
      </p>
      <h1 className="mb-10 font-display text-3xl font-light sm:text-4xl">
        Your wishlist
      </h1>
      <ProductGrid
        products={savedProducts}
        onAdd={onAdd}
        onToggleFavorite={onToggleFavorite}
        favorites={favorites}
        className="grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      />
    </section>
  );
}

export default Wishlist;
