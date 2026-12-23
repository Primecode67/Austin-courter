import { useEffect, useRef } from "react";
import { gsap } from "../animations/gsap.js";
import ProductCard from "./ProductCard.jsx";

function ProductGrid({
  products,
  onAdd,
  onToggleFavorite,
  favorites = [],
  className = "",
}) {
  const gridRef = useRef(null);
  const productIds = products.map((product) => product.id).join(",");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const context = gsap.context(() => {
      const cards = gsap.utils.toArray(".product-card", gridRef.current);

      gsap.fromTo(
        cards,
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 88%",
            once: true,
          },
        },
      );
    }, gridRef);

    return () => context.revert();
  }, [productIds]);

  return (
    <div ref={gridRef} className={className}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAdd={onAdd}
          onToggleFavorite={onToggleFavorite}
          isFavorite={favorites.includes(product.id)}
        />
      ))}
    </div>
  );
}

export default ProductGrid;
