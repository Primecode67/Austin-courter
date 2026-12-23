import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { gsap, ScrollTrigger } from "../animations/gsap.js";
import formatPrice from "../utils/formatPrice.js";

const colorValues = {
  Black: "#202020",
  White: "#ffffff",
  Ivory: "#f4f0e8",
  Cream: "#e9e2d4",
  Sand: "#cdbda4",
  Stone: "#a7a297",
  Olive: "#667052",
  Forest: "#34473c",
  Navy: "#24344a",
  Charcoal: "#4a4a48",
  "Heather Grey": "#a7a7a4",
  Oat: "#d8ccba",
  Natural: "#ded3bf",
  Khaki: "#a89979",
  Tobacco: "#8d6046",
  Ecru: "#e8dfd0",
  Indigo: "#43546c",
  "Washed black": "#555452",
  Clay: "#bd7968",
  Rose: "#c18d89",
  Champagne: "#cfbda3",
  "Pale blue": "#afc3d2",
  "Blue stripe": "#829cb1",
  "Blue": "#718ea5",
  "Moss": "#667052",
  Wine: "#743f49",
  Sage: "#a1a78f",
  Camel: "#aa8767",
};

function ProductCard({
  product,
  onAdd,
  onToggleFavorite,
  isFavorite = false,
}) {
  const cardRef = useRef(null);
  const floatLayerRef = useRef(null);
  const parallaxLayerRef = useRef(null);
  const tiltXRef = useRef(null);
  const tiltYRef = useRef(null);
  const imageXRef = useRef(null);
  const imageYRef = useRef(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const context = gsap.context(() => {
      const duration = 3.2 + (product.id.length % 5) * 0.35;
      const drift = 5 + (product.name.length % 4) * 1.5;
      const rotation = product.id.length % 2 === 0 ? 0.45 : -0.45;

      const floatTimeline = gsap.timeline({
        repeat: -1,
        yoyo: true,
        paused: true,
      });

      floatTimeline
        .to(floatLayerRef.current, {
          y: -drift,
          rotateZ: rotation,
          duration,
          ease: "sine.inOut",
        })
        .to(floatLayerRef.current, {
          y: drift / 2,
          rotateZ: -rotation,
          duration: duration * 1.15,
          ease: "sine.inOut",
        });

      ScrollTrigger.create({
        trigger: cardRef.current,
        start: "top bottom",
        end: "bottom top",
        onEnter: () => floatTimeline.play(),
        onEnterBack: () => floatTimeline.play(),
        onLeave: () => floatTimeline.pause(),
        onLeaveBack: () => floatTimeline.pause(),
      });

      gsap.set(cardRef.current, { transformPerspective: 1000 });
      tiltXRef.current = gsap.quickTo(cardRef.current, "rotationX", {
        duration: 0.45,
        ease: "power3.out",
      });
      tiltYRef.current = gsap.quickTo(cardRef.current, "rotationY", {
        duration: 0.45,
        ease: "power3.out",
      });
      imageXRef.current = gsap.quickTo(parallaxLayerRef.current, "x", {
        duration: 0.5,
        ease: "power3.out",
      });
      imageYRef.current = gsap.quickTo(parallaxLayerRef.current, "y", {
        duration: 0.5,
        ease: "power3.out",
      });
    }, cardRef);

    return () => context.revert();
  }, [product.id, product.name]);

  function moveCardWithPointer(event) {
    if (event.pointerType !== "mouse" || !cardRef.current) {
      return;
    }

    const bounds = cardRef.current.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;

    tiltXRef.current?.(vertical * -3);
    tiltYRef.current?.(horizontal * 3);
    imageXRef.current?.(horizontal * 8);
    imageYRef.current?.(vertical * 5);
  }

  function resetCardPosition() {
    tiltXRef.current?.(0);
    tiltYRef.current?.(0);
    imageXRef.current?.(0);
    imageYRef.current?.(0);
  }

  function addProduct() {
    onAdd(product, product.sizes[0], product.colors[0], 1);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  }

  return (
    <article
      className="product-card group [transform-style:preserve-3d]"
      ref={cardRef}
      onPointerMove={moveCardWithPointer}
      onPointerLeave={resetCardPosition}
    >
      <div className="relative mb-4">
        <Link
          className="relative block aspect-[3/4] overflow-hidden bg-[#eeeae3]"
          to={`/product/${product.id}`}
          aria-label={`View ${product.name}`}
        >
          <div ref={floatLayerRef} className="absolute inset-0 will-change-transform">
            <div ref={parallaxLayerRef} className="h-full w-full">
              <motion.img
                className="h-full w-full object-cover"
                src={product.image}
                alt={product.alt}
                loading="lazy"
                whileHover={{ scale: 1.045 }}
                transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
              />
            </div>
          </div>
          {product.newArrival && (
            <span className="absolute top-3 left-3 bg-cream px-3 py-1 text-[10px] tracking-[0.12em] uppercase">
              New
            </span>
          )}
          {product.bestSeller && (
            <span className="absolute bottom-3 left-3 bg-cream/90 px-3 py-1 text-[10px] tracking-[0.12em] uppercase">
              Best seller
            </span>
          )}
        </Link>
        <button
          className="absolute top-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-cream/90 transition-transform hover:scale-105"
          type="button"
          aria-label={`${isFavorite ? "Remove" : "Add"} ${product.name} ${isFavorite ? "from" : "to"} wishlist`}
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(product)}
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill={isFavorite ? "currentColor" : "none"}
            aria-hidden="true"
          >
            <path
              d="M20.8 8.7c0 4.1-8.8 10-8.8 10s-8.8-5.9-8.8-10a4.7 4.7 0 0 1 8.8-2.3 4.7 4.7 0 0 1 8.8 2.3Z"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="mb-1 text-[10px] tracking-[0.12em] text-[#77736d] uppercase">
            {product.category}
          </p>
          <Link
            className="font-display text-sm font-medium hover:underline"
            to={`/product/${product.id}`}
          >
            {product.name}
          </Link>
          <p className="mt-1 text-sm">{formatPrice(product.price)}</p>
          <div className="mt-3 flex items-center gap-1.5" aria-label={`Available colours: ${product.colors.join(", ")}`}>
            {product.colors.map((color) => (
              <span
                key={color}
                className="h-3.5 w-3.5 rounded-full border border-black/20"
                style={{ backgroundColor: colorValues[color] || "#b5b0a7" }}
                title={color}
              />
            ))}
            <span className="ml-1 text-[10px] text-[#77736d]">
              {product.colors.length} colours
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <Link
          className="border-b border-black/35 pb-1 text-[10px] tracking-[0.1em] uppercase transition-colors hover:border-black"
          to={`/product/${product.id}`}
        >
          View product
        </Link>
        <motion.button
          className="bg-ink px-4 py-2.5 text-[10px] tracking-[0.1em] text-white uppercase transition-colors hover:bg-[#393733]"
          onClick={addProduct}
          type="button"
          whileTap={{ scale: 0.96 }}
        >
          {added ? "Added" : "Add to bag"}
        </motion.button>
      </div>
    </article>
  );
}

export default ProductCard;
