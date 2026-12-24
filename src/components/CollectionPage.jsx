import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import ProductGrid from "./ProductGrid.jsx";
import HorizontalProductGallery from "./HorizontalProductGallery.jsx";

function CollectionPage({
  title,
  description,
  products,
  categories,
  onAdd,
  onToggleFavorite,
  favorites,
  horizontalGallery = false,
}) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchText, setSearchText] = useState("");
  const [selectedSize, setSelectedSize] = useState("All sizes");
  const [selectedColor, setSelectedColor] = useState("All colours");
  const [sortBy, setSortBy] = useState("featured");

  const availableColors = useMemo(
    () => [...new Set(products.flatMap((product) => product.colors))].sort(),
    [products],
  );
  const availableSizes = useMemo(
    () => [...new Set(products.flatMap((product) => product.sizes))],
    [products],
  );

  const filteredProducts = products
    .filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const searchValue = searchText.trim().toLowerCase();
      const matchesSearch =
        !searchValue ||
        `${product.name} ${product.category} ${product.description}`
          .toLowerCase()
          .includes(searchValue);
      const matchesSize =
        selectedSize === "All sizes" || product.sizes.includes(selectedSize);
      const matchesColor =
        selectedColor === "All colours" || product.colors.includes(selectedColor);

      return matchesCategory && matchesSearch && matchesSize && matchesColor;
    })
    .sort((first, second) => {
      if (sortBy === "price-low") return first.price - second.price;
      if (sortBy === "price-high") return second.price - first.price;
      if (sortBy === "newest") return second.releaseOrder - first.releaseOrder;
      if (sortBy === "best-selling") {
        return Number(second.bestSeller) - Number(first.bestSeller) ||
          first.releaseOrder - second.releaseOrder;
      }

      return Number(second.featured) - Number(first.featured) ||
        first.releaseOrder - second.releaseOrder;
    });

  function clearFilters() {
    setSelectedCategory("All");
    setSearchText("");
    setSelectedSize("All sizes");
    setSelectedColor("All colours");
    setSortBy("featured");
  }

  return (
    <div>
      <section className="bg-cream px-[6%] py-20 text-center sm:py-28">
        <p className="mb-4 text-[10px] tracking-[0.2em] text-[#77736d] uppercase">
          The AustinVal Interprise collection
        </p>
        <h1 className="font-display text-4xl font-light tracking-[0.12em] sm:text-6xl">
          {title}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#66615b]">
          {description}
        </p>
      </section>

      <section className="px-[6%] py-12 sm:py-16">
        <div className="mb-8 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          <label className="sr-only" htmlFor={`${title}-search`}>
            Search this collection
          </label>
          <input
            id={`${title}-search`}
            className="min-w-0 border border-black/15 bg-white px-4 py-3 text-sm outline-none focus:border-ink"
            type="search"
            placeholder="Search pieces"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />
          <label className="sr-only" htmlFor={`${title}-size`}>
            Filter by size
          </label>
          <select
            id={`${title}-size`}
            className="border border-black/15 bg-white px-4 py-3 text-sm outline-none focus:border-ink"
            value={selectedSize}
            onChange={(event) => setSelectedSize(event.target.value)}
          >
            <option>All sizes</option>
            {availableSizes.map((size) => <option key={size}>{size}</option>)}
          </select>
          <label className="sr-only" htmlFor={`${title}-color`}>
            Filter by colour
          </label>
          <select
            id={`${title}-color`}
            className="border border-black/15 bg-white px-4 py-3 text-sm outline-none focus:border-ink"
            value={selectedColor}
            onChange={(event) => setSelectedColor(event.target.value)}
          >
            <option>All colours</option>
            {availableColors.map((color) => <option key={color}>{color}</option>)}
          </select>
          <label className="sr-only" htmlFor={`${title}-sort`}>
            Sort products
          </label>
          <select
            id={`${title}-sort`}
            className="border border-black/15 bg-white px-4 py-3 text-sm outline-none focus:border-ink"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="featured">Sort: Featured</option>
            <option value="newest">Sort: Newest</option>
            <option value="best-selling">Sort: Best selling</option>
            <option value="price-low">Price: Low to high</option>
            <option value="price-high">Price: High to low</option>
          </select>
        </div>

        <div className="mb-9 flex flex-wrap justify-center gap-2 sm:gap-3">
          {["All", ...categories].map((category) => (
            <motion.button
              className={`border px-4 py-2 text-[10px] tracking-[0.1em] uppercase transition-colors ${
                selectedCategory === category
                  ? "border-ink bg-ink text-white"
                  : "border-black/15 hover:border-ink"
              }`}
              key={category}
              onClick={() => setSelectedCategory(category)}
              type="button"
              aria-pressed={selectedCategory === category}
              whileTap={{ scale: 0.96 }}
            >
              {category}
            </motion.button>
          ))}
        </div>

        <div className="mb-5 flex items-center justify-between text-xs text-[#77736d]">
          <span>{filteredProducts.length} pieces</span>
          {(searchText || selectedCategory !== "All" || selectedSize !== "All sizes" || selectedColor !== "All colours" || sortBy !== "featured") && (
            <button
              className="border-b border-black/30 pb-1 text-[10px] tracking-[0.1em] uppercase hover:border-black"
              onClick={clearFilters}
              type="button"
            >
              Clear filters
            </button>
          )}
        </div>

        {filteredProducts.length > 0 ? (
          horizontalGallery ? (
            <HorizontalProductGallery
              products={filteredProducts}
              onAdd={onAdd}
              onToggleFavorite={onToggleFavorite}
              favorites={favorites}
            />
          ) : (
            <motion.div
              key={`${selectedCategory}-${searchText}-${selectedSize}-${selectedColor}-${sortBy}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <ProductGrid
                products={filteredProducts}
                onAdd={onAdd}
                onToggleFavorite={onToggleFavorite}
                favorites={favorites}
                className="grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              />
            </motion.div>
          )
        ) : (
          <p className="py-16 text-center text-sm text-[#77736d]">
            No pieces match these filters. Try changing your search.
          </p>
        )}
      </section>
    </div>
  );
}

export default CollectionPage;
