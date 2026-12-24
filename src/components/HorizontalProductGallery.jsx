import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../animations/gsap.js";
import ProductCard from "./ProductCard.jsx";

function HorizontalProductGallery({
  products,
  onAdd,
  onToggleFavorite,
  favorites,
}) {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const productIds = products.map((product) => product.id).join(",");

  useEffect(() => {
    if (products.length < 2) {
      return undefined;
    }

    const media = gsap.matchMedia();
    media.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const track = trackRef.current;
        const viewport = viewportRef.current;
        const section = sectionRef.current;

        if (!track || !viewport || !section) {
          return undefined;
        }

        const getTravelDistance = () =>
          Math.max(0, track.scrollWidth - viewport.clientWidth);

        if (getTravelDistance() === 0) {
          return undefined;
        }

        const tween = gsap.to(track, {
          x: () => -getTravelDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: () => {
              const headerHeight = document.querySelector("header")?.offsetHeight ?? 0;
              return `top top+=${headerHeight}`;
            },
            end: () => `+=${getTravelDistance()}`,
            scrub: 0.8,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        return () => tween.scrollTrigger?.kill();
      },
    );

    const refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      window.cancelAnimationFrame(refreshFrame);
      media.revert();
    };
  }, [productIds, products.length]);

  return (
    <section
      ref={sectionRef}
      className="men-gallery-section bg-cream py-12 md:flex md:min-h-[calc(100svh-124px)] md:flex-col md:justify-center md:py-10"
      aria-labelledby="men-gallery-heading"
    >
      <div className="mb-7 flex items-end justify-between gap-6 sm:mb-9">
        <div>
          <p className="mb-2 text-[10px] tracking-[0.2em] text-[#77736d] uppercase">
            AustinVal Interprise / 01
          </p>
          <h2
            id="men-gallery-heading"
            className="font-display text-3xl font-light tracking-[0.1em] sm:text-4xl"
          >
            THE MEN&apos;S COLLECTION
          </h2>
        </div>
        <p className="hidden shrink-0 text-[10px] tracking-[0.15em] text-[#77736d] uppercase sm:block">
          {String(products.length).padStart(2, "0")} pieces
        </p>
      </div>

      <div
        ref={viewportRef}
        className="men-gallery-viewport"
        role="region"
        aria-label="Men's collection products"
        tabIndex={0}
      >
        <div ref={trackRef} className="men-gallery-track">
          {products.map((product) => (
            <div className="men-gallery-card" key={product.id}>
              <ProductCard
                product={product}
                onAdd={onAdd}
                onToggleFavorite={onToggleFavorite}
                isFavorite={favorites.includes(product.id)}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-7 flex items-center justify-between text-[10px] tracking-[0.14em] text-[#77736d] uppercase sm:mt-9">
        <span className="men-gallery-hint">Scroll to discover</span>
        <span className="men-gallery-mobile-hint">Swipe to explore</span>
        <span aria-hidden="true" className="men-gallery-indicator">
          <span />
        </span>
      </div>
    </section>
  );
}

export default HorizontalProductGallery;
