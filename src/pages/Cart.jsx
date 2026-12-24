import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import formatPrice from "../utils/formatPrice.js";

function Cart({ items, onRemove, onUpdateQuantity }) {
  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  if (items.length === 0) {
    return (
      <section className="px-6 py-24 text-center sm:py-32">
        <p className="mb-3 text-[10px] tracking-[0.2em] text-[#77736d] uppercase">
          Your shopping bag
        </p>
        <h1 className="font-display text-3xl font-light">Your bag is empty.</h1>
        <p className="mt-4 text-sm text-[#77736d]">Find something you love.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link className="bg-ink px-6 py-3 text-[10px] tracking-[0.15em] text-white uppercase" to="/men">
            Shop men
          </Link>
          <Link className="border border-ink px-6 py-3 text-[10px] tracking-[0.15em] uppercase" to="/women">
            Shop women
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-[6%] py-12 sm:py-20">
      <p className="mb-3 text-[10px] tracking-[0.2em] text-[#77736d] uppercase">
        AustinVal Interprise
      </p>
      <h1 className="mb-10 font-display text-3xl font-light sm:text-4xl">
        Your shopping bag
      </h1>

      <div className="divide-y divide-black/10 border-y border-black/10">
        {items.map((item) => (
          <motion.article
            className="grid grid-cols-[76px_1fr_auto] gap-3 py-5 sm:grid-cols-[120px_1fr_auto] sm:gap-6"
            key={`${item.product.id}-${item.size}-${item.color}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <Link to={`/product/${item.product.id}`}>
              <img
                className="aspect-[3/4] w-full bg-[#eeeae3] object-cover"
                src={item.product.image}
                alt={item.product.alt}
              />
            </Link>
            <div className="py-1">
              <Link className="font-display text-base" to={`/product/${item.product.id}`}>
                {item.product.name}
              </Link>
              <p className="mt-2 text-xs text-[#77736d]">
                Size {item.size} · Colour {item.color}
              </p>
              <div className="mt-4 flex items-center gap-3">
                <button
                  className="grid h-8 w-8 place-items-center border border-black/20 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                  onClick={() =>
                    onUpdateQuantity(
                      item.product.id,
                      item.size,
                      item.color,
                      item.quantity - 1,
                    )
                  }
                  type="button"
                  aria-label={`Decrease ${item.product.name} quantity`}
                  disabled={item.quantity <= 1}
                >
                  −
                </button>
                <span className="min-w-4 text-center text-xs">{item.quantity}</span>
                <button
                  className="grid h-8 w-8 place-items-center border border-black/20 text-sm"
                  onClick={() =>
                    onUpdateQuantity(
                      item.product.id,
                      item.size,
                      item.color,
                      item.quantity + 1,
                    )
                  }
                  type="button"
                  aria-label={`Increase ${item.product.name} quantity`}
                >
                  +
                </button>
              </div>
              <button
                className="mt-5 border-b border-black/40 pb-1 text-[10px] tracking-[0.12em] uppercase hover:border-black"
                onClick={() => onRemove(item.product.id, item.size, item.color)}
                type="button"
              >
                Remove
              </button>
            </div>
            <p className="pt-1 text-sm">
              {formatPrice(item.product.price * item.quantity)}
            </p>
          </motion.article>
        ))}
      </div>

      <div className="ml-auto mt-8 max-w-sm">
        <div className="flex justify-between border-b border-black/10 pb-4 text-sm">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
        <p className="mt-3 text-xs leading-6 text-[#77736d]">
          Shipping and taxes are not included. Online checkout and payment are not set up yet.
        </p>
        <p className="mt-5 w-full bg-[#e8e4de] px-6 py-4 text-center text-[10px] tracking-[0.14em] text-[#66615b] uppercase">
          Checkout coming soon
        </p>
        <Link className="mt-5 block text-center text-[10px] tracking-[0.15em] uppercase underline underline-offset-4" to="/men">
          Continue shopping
        </Link>
      </div>
    </section>
  );
}

export default Cart;
