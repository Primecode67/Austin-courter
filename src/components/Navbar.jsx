import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";

function Navbar({ cartCount, favoriteCount }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-30 bg-cream/95 backdrop-blur-sm">
      <p className="bg-ink px-4 py-2 text-center text-[9px] tracking-[0.16em] text-white uppercase">
        Modern essentials, considered for everyday life
      </p>
      <div className="flex h-[76px] items-center justify-between border-b border-black/10 px-[6%] sm:h-[88px]">
        <Link
          className="font-display text-[14px] font-medium tracking-[0.17em] sm:text-base"
          to="/"
          aria-label="AustinVal Interprise home"
          onClick={closeMenu}
        >
          AUSTINVAL INTERPRISE
        </Link>

        <motion.nav
          className="hidden items-center gap-8 text-[10px] tracking-[0.13em] uppercase lg:flex"
          aria-label="Main navigation"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
        >
          <Link className="transition-opacity hover:opacity-55" to="/men">Men</Link>
          <Link className="transition-opacity hover:opacity-55" to="/women">Women</Link>
          <Link className="transition-opacity hover:opacity-55" to="/about">Our story</Link>
          <Link className="transition-opacity hover:opacity-55" to="/contact">Contact</Link>
        </motion.nav>

        <div className="flex items-center gap-4">
          <Link
            className="relative grid h-10 w-10 place-items-center"
            to="/wishlist"
            aria-label={`Wishlist, ${favoriteCount} saved items`}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M20.8 8.7c0 4.1-8.8 10-8.8 10s-8.8-5.9-8.8-10a4.7 4.7 0 0 1 8.8-2.3 4.7 4.7 0 0 1 8.8 2.3Z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            </svg>
            {favoriteCount > 0 && (
              <span className="absolute top-0 right-0 grid h-4 min-w-4 place-items-center rounded-full bg-ink px-1 text-[8px] text-white">
                {favoriteCount}
              </span>
            )}
          </Link>
          <Link
            className="flex items-center gap-2 text-[10px] tracking-[0.1em] uppercase"
            to="/cart"
            aria-label={`Shopping bag, ${cartCount} items`}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 8h14l1 13H4L5 8Z" stroke="currentColor" />
              <path d="M9 9V6a3 3 0 0 1 6 0v3" stroke="currentColor" />
            </svg>
            <span className="hidden sm:inline">Bag</span>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={cartCount}
                className="inline-grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[9px] text-white"
                initial={{ scale: 0.75, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.75, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {cartCount}
              </motion.span>
            </AnimatePresence>
          </Link>

          <button
            className="grid h-10 w-10 place-items-center lg:hidden"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="flex w-5 flex-col gap-[5px]">
              <motion.span
                className="h-px bg-ink"
                animate={menuOpen ? { y: 3, rotate: 45 } : { y: 0, rotate: 0 }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="h-px bg-ink"
                animate={menuOpen ? { y: -3, rotate: -45 } : { y: 0, rotate: 0 }}
                transition={{ duration: 0.2 }}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            className="absolute top-full right-0 left-0 overflow-hidden border-b border-black/10 bg-cream px-[6%] lg:hidden"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <div className="flex flex-col gap-5 py-5 text-xs tracking-[0.13em] uppercase">
              <Link onClick={closeMenu} to="/men">Men</Link>
              <Link onClick={closeMenu} to="/women">Women</Link>
              <Link onClick={closeMenu} to="/about">Our story</Link>
              <Link onClick={closeMenu} to="/contact">Contact</Link>
              <Link onClick={closeMenu} to="/wishlist">Wishlist ({favoriteCount})</Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
