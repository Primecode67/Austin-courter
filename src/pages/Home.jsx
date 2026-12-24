import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { gsap } from "../animations/gsap.js";
import ProductGrid from "../components/ProductGrid.jsx";
import Reveal from "../components/Reveal.jsx";
import { products } from "../data/products.js";

const featuredProducts = products.filter((product) => product.featured);
const newArrivals = products.filter((product) => product.newArrival);
const bestSellers = products.filter((product) => product.bestSeller);
const trendingProducts = products.filter((product) => product.trending);
const popularOutfits = products.filter((product) =>
  product.category === "Two-piece outfits",
);
const heroImage =
  "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2200&q=90";

function Home({ onAdd, favorites, onToggleFavorite }) {
  const [introVisible, setIntroVisible] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const heroRef = useRef(null);
  const heroImageRef = useRef(null);
  const heroCopyRef = useRef(null);
  const introOverlayRef = useRef(null);
  const introNameRef = useRef(null);

  useEffect(() => {
    if (!introVisible) {
      return undefined;
    }

    const context = gsap.context(() => {
      gsap.set(heroImageRef.current, { autoAlpha: 0, scale: 1.12 });
      gsap.set(heroCopyRef.current, { autoAlpha: 0 });

      gsap
        .timeline({ onComplete: () => setIntroVisible(false) })
        .fromTo(
          introNameRef.current,
          { yPercent: 110, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.9,
            ease: "power4.out",
          },
        )
        .to(
          introNameRef.current,
          { letterSpacing: "0.24em", duration: 0.45, ease: "power2.out" },
          "-=0.25",
        )
        .to(
          introOverlayRef.current,
          { yPercent: -100, duration: 0.95, ease: "power4.inOut" },
          "+=0.6",
        )
        .to(
          heroImageRef.current,
          { autoAlpha: 1, scale: 1.06, duration: 1.15, ease: "power2.out" },
          "-=0.65",
        )
        .fromTo(
          heroCopyRef.current,
          { y: 18 },
          { y: 0, autoAlpha: 1, duration: 0.75, ease: "power3.out" },
          "-=0.9",
        )
        .fromTo(
          ".hero-kicker",
          { y: 12, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.55, ease: "power2.out" },
          "-=0.5",
        )
        .fromTo(
          ".hero-title-line",
          { yPercent: 110, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.75,
            stagger: 0.13,
            ease: "power4.out",
          },
          "-=0.35",
        )
        .fromTo(
          ".hero-description",
          { y: 12, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.6, ease: "power2.out" },
          "-=0.35",
        )
        .fromTo(
          ".hero-actions",
          { y: 12, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.6, ease: "power2.out" },
          "-=0.3",
        );
    }, heroRef);

    return () => context.revert();
  }, [introVisible]);

  useEffect(() => {
    if (
      introVisible ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const parallaxAmount = window.innerWidth < 768 ? 2 : 4;
    const context = gsap.context(() => {
      gsap.to(heroImageRef.current, {
        yPercent: parallaxAmount,
        scale: window.innerWidth < 768 ? 1.04 : 1.07,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    }, heroRef);

    return () => context.revert();
  }, [introVisible]);

  return (
    <div>
      {introVisible && (
        <div
          ref={introOverlayRef}
          className="fixed inset-0 z-[100] grid place-items-center bg-cream text-ink"
          aria-hidden="true"
        >
          <div className="w-full px-4 py-4 text-center">
            <span
              ref={introNameRef}
              className="inline-block whitespace-nowrap font-display text-[clamp(1.15rem,6vw,3rem)] leading-[1.2] font-semibold tracking-[0.12em]"
            >
              AUSTINVAL INTERPRISE
            </span>
          </div>
          <span className="absolute bottom-8 text-[9px] tracking-[0.25em] text-[#77736d] uppercase">
            Considered form · Everyday life
          </span>
        </div>
      )}
      <section
        ref={heroRef}
        className="relative grid min-h-[min(780px,calc(100vh-100px))] items-center overflow-hidden bg-[#bcb8b1] sm:min-h-[min(780px,calc(100vh-112px))]"
      >
        <div
          ref={heroImageRef}
          className="absolute inset-0 overflow-hidden"
          role="img"
          aria-label="Fashion model wearing a modern neutral-toned outfit"
        >
          <img
            className="h-full w-full select-none object-cover object-[center_38%]"
            src={heroImage}
            alt=""
            fetchPriority="high"
            draggable="false"
          />
        </div>
        <div className="absolute inset-0 bg-black/35" />

        <div
          ref={heroCopyRef}
          className="relative z-10 mx-[7%] max-w-2xl py-24 text-white"
        >
          <p className="hero-kicker mb-6 text-[10px] tracking-[0.3em] uppercase sm:text-xs">
            AUSTINVAL INTERPRISE · Modern essentials
          </p>
          <h1 className="font-display text-5xl leading-[0.95] font-light tracking-[0.12em] sm:text-7xl lg:text-8xl">
            <span className="block overflow-hidden">
              <span className="hero-title-line block">
                Style that
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-title-line block">
                speaks for you.
              </span>
            </span>
          </h1>
          <p className="hero-description mt-7 max-w-md text-sm leading-7 text-white/85 sm:text-base">
            Considered pieces and modern essentials, designed for the life you
            live.
          </p>
          <div className="hero-actions mt-9 flex flex-wrap gap-3">
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link
                className="inline-block border border-white bg-white px-7 py-3 text-[10px] tracking-[0.18em] text-ink uppercase transition-colors hover:bg-transparent hover:text-white motion-reduce:transition-none"
                to="/men"
              >
                Shop men
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link
                className="inline-block border border-white px-7 py-3 text-[10px] tracking-[0.18em] uppercase transition-colors hover:bg-white hover:text-ink motion-reduce:transition-none"
                to="/women"
              >
                Shop women
              </Link>
            </motion.div>
          </div>
        </div>

        <span className="absolute right-[7%] bottom-8 hidden text-[10px] tracking-[0.2em] text-white/80 uppercase md:block">
          Collection 01 — Everyday form
        </span>
      </section>

      <section className="px-[6%] py-16 sm:py-24">
        <Reveal>
          <div className="mb-9 flex items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-[10px] tracking-[0.2em] text-[#77736d] uppercase">
                Find your uniform
              </p>
              <h2 className="font-display text-3xl font-light tracking-wide sm:text-4xl">
                Shop by collection
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <Link className="group relative block aspect-[4/3] overflow-hidden bg-[#ddd7cf]" to="/men">
              <img
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                src={products.find((product) => product.collection === "men").image}
                alt="AustinVal Interprise men's clothing collection"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/15 transition-colors group-hover:bg-black/30" />
              <div className="absolute bottom-7 left-7 text-white">
                <p className="mb-2 text-[10px] tracking-[0.2em] uppercase">Made for every day</p>
                <h3 className="font-display text-3xl font-light tracking-[0.12em]">MEN</h3>
                <span className="mt-3 inline-block border-b border-white pb-1 text-[10px] tracking-[0.15em] uppercase">
                  Explore the collection
                </span>
              </div>
            </Link>
          </Reveal>
          <Reveal>
            <Link className="group relative block aspect-[4/3] overflow-hidden bg-[#ddd7cf]" to="/women">
              <motion.img
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                src={products.find((product) => product.collection === "women").image}
                alt="AustinVal Interprise women's clothing collection"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/15 transition-colors group-hover:bg-black/30" />
              <div className="absolute bottom-7 left-7 text-white">
                <p className="mb-2 text-[10px] tracking-[0.2em] uppercase">Ease in every detail</p>
                <h3 className="font-display text-3xl font-light tracking-[0.12em]">WOMEN</h3>
                <span className="mt-3 inline-block border-b border-white pb-1 text-[10px] tracking-[0.15em] uppercase">
                  Explore the collection
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-white px-[6%] py-16 sm:py-24">
        <Reveal>
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="mb-3 text-[10px] tracking-[0.2em] text-[#77736d] uppercase">
                The considered edit
              </p>
              <h2 className="font-display text-3xl font-light tracking-wide sm:text-4xl">
                Featured pieces
              </h2>
            </div>
            <Link className="hidden border-b border-black/40 pb-1 text-[10px] tracking-[0.15em] uppercase sm:inline-block" to="/men">
              Shop men
            </Link>
          </div>
        </Reveal>
        <ProductGrid
          products={featuredProducts.slice(0, 4)}
          onAdd={onAdd}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
          className="grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
        />
      </section>

      <section className="px-[6%] py-16 sm:py-24">
        <Reveal>
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="mb-3 text-[10px] tracking-[0.2em] text-[#77736d] uppercase">
                Just arrived
              </p>
              <h2 className="font-display text-3xl font-light tracking-wide sm:text-4xl">
                New arrivals
              </h2>
            </div>
            <Link className="hidden border-b border-black/40 pb-1 text-[10px] tracking-[0.15em] uppercase sm:inline-block" to="/women">
              Shop women
            </Link>
          </div>
        </Reveal>
        <ProductGrid
          products={newArrivals.slice(0, 4)}
          onAdd={onAdd}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
          className="grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
        />
      </section>

      <section className="bg-white px-[6%] py-16 sm:py-24">
        <Reveal>
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="mb-3 text-[10px] tracking-[0.2em] text-[#77736d] uppercase">
                Most-loved essentials
              </p>
              <h2 className="font-display text-3xl font-light tracking-wide sm:text-4xl">
                Best sellers
              </h2>
            </div>
            <Link className="hidden border-b border-black/40 pb-1 text-[10px] tracking-[0.15em] uppercase sm:inline-block" to="/men">
              Explore the edit
            </Link>
          </div>
        </Reveal>
        <ProductGrid
          products={bestSellers.slice(0, 4)}
          onAdd={onAdd}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
          className="grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
        />
      </section>

      <section className="px-[6%] py-16 sm:py-24">
        <Reveal>
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="mb-3 text-[10px] tracking-[0.2em] text-[#77736d] uppercase">
                In focus now
              </p>
              <h2 className="font-display text-3xl font-light tracking-wide sm:text-4xl">
                Trending now
              </h2>
            </div>
          </div>
        </Reveal>
        <ProductGrid
          products={trendingProducts.slice(0, 4)}
          onAdd={onAdd}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
          className="grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
        />
      </section>

      <section className="bg-[#eeeae3] px-[6%] py-16 sm:py-24">
        <Reveal>
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="mb-3 text-[10px] tracking-[0.2em] text-[#77736d] uppercase">
                Made to go together
              </p>
              <h2 className="font-display text-3xl font-light tracking-wide sm:text-4xl">
                Popular outfits
              </h2>
            </div>
            <Link className="hidden border-b border-black/40 pb-1 text-[10px] tracking-[0.15em] uppercase sm:inline-block" to="/women">
              Find your set
            </Link>
          </div>
        </Reveal>
        <ProductGrid
          products={popularOutfits.slice(0, 4)}
          onAdd={onAdd}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
          className="grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
        />
      </section>

      <section className="px-[7%] py-16 sm:py-24">
        <Reveal>
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 text-[10px] tracking-[0.2em] text-[#77736d] uppercase">
              A considered wardrobe
            </p>
            <h2 className="font-display text-3xl leading-tight font-light sm:text-5xl">
              Thoughtful pieces for the way you move through the world.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#66615b]">
              AustinVal Interprise is built around ease, versatility and a quieter
              approach to personal style. Discover pieces made to feel at home
              in your everyday.
            </p>
            <Link
              className="mt-7 inline-block border-b border-black/40 pb-1 text-[10px] tracking-[0.15em] uppercase hover:border-black"
              to="/about"
            >
              Read our story
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="bg-white px-[7%] py-16 sm:py-20">
        <Reveal>
          <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-3">
            <div>
              <p className="mb-3 text-[10px] tracking-[0.18em] uppercase">Delivery</p>
              <p className="text-sm leading-6 text-[#77736d]">
                Contact our team to confirm delivery options and charges for
                your location.
              </p>
            </div>
            <div>
              <p className="mb-3 text-[10px] tracking-[0.18em] uppercase">Returns & exchanges</p>
              <p className="text-sm leading-6 text-[#77736d]">
                Please contact client care to confirm current return or
                exchange options before sending an item back.
              </p>
            </div>
            <div>
              <p className="mb-3 text-[10px] tracking-[0.18em] uppercase">Personal support</p>
              <p className="text-sm leading-6 text-[#77736d]">
                Need help with fit or a product? We are happy to answer
                questions before you choose.
              </p>
              <Link className="mt-3 inline-block border-b border-black/30 pb-1 text-xs" to="/contact">
                Contact us
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="bg-cream px-[7%] py-16 sm:py-20">
        <Reveal>
          <div className="mx-auto max-w-5xl">
            <p className="mb-3 text-center text-[10px] tracking-[0.2em] text-[#77736d] uppercase">
              Studio notes
            </p>
            <h2 className="text-center font-display text-3xl font-light sm:text-4xl">
              A few words about the collection
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-xs leading-6 text-[#77736d]">
              The notes below are sample/demo content, not verified customer
              reviews.
            </p>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                "Simple shapes make getting dressed feel effortless.",
                "Thoughtful details, with room to make each piece your own.",
                "A calm palette that works across the everyday wardrobe.",
              ].map((note) => (
                <blockquote className="border border-black/10 bg-white/60 p-6" key={note}>
                  <p className="font-display text-xl leading-7 text-[#48443f]">
                    “{note}”
                  </p>
                  <footer className="mt-5 text-[9px] tracking-[0.15em] text-[#77736d] uppercase">
                    Sample demo note
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="bg-ink px-[7%] py-20 text-center text-white sm:py-28">
        <Reveal>
          <p className="mb-4 text-[10px] tracking-[0.25em] text-white/60 uppercase">
            Less, but better
          </p>
          <h2 className="mx-auto max-w-3xl font-display text-3xl leading-tight font-light tracking-wide sm:text-5xl">
            The everyday edit.<br />Made to feel like you.
          </h2>
          <Link
            className="mt-8 inline-block border border-white/60 px-7 py-3 text-[10px] tracking-[0.18em] uppercase transition-colors hover:bg-white hover:text-ink motion-reduce:transition-none"
            to="/about"
          >
            Discover our approach
          </Link>
        </Reveal>
      </section>
    </div>
  );
}

export default Home;
