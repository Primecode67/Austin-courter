import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import formatPrice from "../utils/formatPrice.js";
import { products } from "../data/products.js";

function ProductDetails({ onAdd }) {
  const { productId } = useParams();
  const product = products.find((item) => item.id === productId);
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || "");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setSelectedSize("M");
    setSelectedColor(product?.colors[0] || "");
    setQuantity(1);
    setAdded(false);
  }, [productId, product]);

  if (!product) {
    return (
      <section className="px-6 py-24 text-center">
        <h1 className="font-display text-3xl font-light">Piece not found</h1>
        <Link className="mt-6 inline-block border-b border-black pb-1 text-sm" to="/men">
          Continue shopping
        </Link>
      </section>
    );
  }

  function addProduct() {
    onAdd(product, selectedSize, selectedColor, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  return (
    <div className="px-[6%] py-10 sm:py-16">
      <p className="mb-8 text-[10px] tracking-[0.15em] text-[#77736d] uppercase">
        <Link className="hover:underline" to={product.collection === "men" ? "/men" : "/women"}>
          {product.collection}
        </Link>
        <span className="px-2">/</span>
        {product.category}
      </p>

      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:gap-16">
        <div className="overflow-hidden bg-[#eeeae3]">
          <motion.img
            className="aspect-[4/5] h-full w-full object-cover"
            src={product.image}
            alt={product.alt}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>

        <div className="py-2 md:py-10">
          <p className="mb-3 text-[10px] tracking-[0.18em] text-[#77736d] uppercase">
            AustinVal Interprise / {product.category}
          </p>
          <h1 className="font-display text-3xl font-light sm:text-4xl">{product.name}</h1>
          <p className="mt-4 text-lg">{formatPrice(product.price)}</p>
          <p className="mt-8 max-w-lg text-sm leading-7 text-[#66615b]">
            {product.description}
          </p>

          <div className="mt-10">
            <div className="mb-3 flex justify-between text-[10px] tracking-[0.12em] uppercase">
              <span>Select size</span>
              <span>XS - XL</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <motion.button
                  className={`h-11 min-w-11 border px-3 text-xs transition-colors ${
                    selectedSize === size
                      ? "border-ink bg-ink text-white"
                      : "border-black/20 hover:border-ink"
                  }`}
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  type="button"
                  aria-pressed={selectedSize === size}
                  whileTap={{ scale: 0.95 }}
                >
                  {size}
                </motion.button>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <p className="mb-3 text-[10px] tracking-[0.12em] uppercase">
              Select colour <span className="text-[#77736d]">— {selectedColor}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <motion.button
                  className={`border px-4 py-2 text-xs transition-colors ${
                    selectedColor === color
                      ? "border-ink bg-ink text-white"
                      : "border-black/20 hover:border-ink"
                  }`}
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  type="button"
                  aria-pressed={selectedColor === color}
                  whileTap={{ scale: 0.96 }}
                >
                  {color}
                </motion.button>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <p className="mb-3 text-[10px] tracking-[0.12em] uppercase">
              Quantity
            </p>
            <div className="inline-flex items-center border border-black/20">
              <button
                className="grid h-11 w-11 place-items-center text-lg disabled:cursor-not-allowed disabled:opacity-40"
                onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                type="button"
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
              >
                −
              </button>
              <span className="min-w-10 text-center text-sm" aria-live="polite">
                {quantity}
              </span>
              <button
                className="grid h-11 w-11 place-items-center text-lg"
                onClick={() => setQuantity((current) => current + 1)}
                type="button"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          <motion.button
            className="mt-8 w-full bg-ink px-6 py-4 text-[10px] tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#393733] motion-reduce:transition-none"
            onClick={addProduct}
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.99 }}
          >
            {added ? "Added to bag" : "Add to bag"}
          </motion.button>
          <p className="mt-4 text-xs leading-6 text-[#77736d]">
            Questions about fit or product details?{" "}
            <Link className="underline underline-offset-4" to="/contact">
              Contact client care.
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
