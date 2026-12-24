import { lazy, Suspense, useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import SmoothScroll from "./components/SmoothScroll.jsx";

const Home = lazy(() => import("./pages/Home.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const LegalPage = lazy(() => import("./pages/LegalPage.jsx"));
const Men = lazy(() => import("./pages/Men.jsx"));
const Women = lazy(() => import("./pages/Women.jsx"));
const ProductDetails = lazy(() => import("./pages/ProductDetails.jsx"));
const Cart = lazy(() => import("./pages/Cart.jsx"));
const Wishlist = lazy(() => import("./pages/Wishlist.jsx"));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const location = useLocation();

  function addToCart(product, size, color, quantity = 1) {
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) =>
          item.product.id === product.id &&
          item.size === size &&
          item.color === color,
      );

      if (existingItem) {
        return currentCart.map((item) =>
          item.product.id === product.id &&
          item.size === size &&
          item.color === color
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }

      return [...currentCart, { product, size, color, quantity }];
    });
  }

  function removeFromCart(productId, size, color) {
    setCart((currentCart) =>
      currentCart.filter(
        (item) =>
          item.product.id !== productId ||
          item.size !== size ||
          item.color !== color,
      ),
    );
  }

  function updateCartQuantity(productId, size, color, quantity) {
    if (quantity < 1) {
      removeFromCart(productId, size, color);
      return;
    }

    setCart((currentCart) =>
      currentCart.map((item) =>
        item.product.id === productId &&
        item.size === size &&
        item.color === color
          ? { ...item, quantity }
          : item,
      ),
    );
  }

  function toggleFavorite(product) {
    setFavorites((currentFavorites) =>
      currentFavorites.includes(product.id)
        ? currentFavorites.filter((id) => id !== product.id)
        : [...currentFavorites, product.id],
    );
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="min-h-screen">
      <ScrollToTop />
      <SmoothScroll />
      <Navbar cartCount={cartCount} favoriteCount={favorites.length} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.32, ease: "easeOut" }}
        >
          <Suspense
            fallback={
              <div className="grid min-h-[50vh] place-items-center text-xs tracking-[0.15em] uppercase">
                Loading collection
              </div>
            }
          >
            <Routes location={location}>
              <Route
                path="/"
                element={
                  <Home
                    onAdd={addToCart}
                    favorites={favorites}
                    onToggleFavorite={toggleFavorite}
                  />
                }
              />
              <Route
                path="/men"
                element={
                  <Men
                    onAdd={addToCart}
                    favorites={favorites}
                    onToggleFavorite={toggleFavorite}
                  />
                }
              />
              <Route
                path="/women"
                element={
                  <Women
                    onAdd={addToCart}
                    favorites={favorites}
                    onToggleFavorite={toggleFavorite}
                  />
                }
              />
              <Route
                path="/product/:productId"
                element={<ProductDetails onAdd={addToCart} />}
              />
              <Route
                path="/cart"
                element={
                  <Cart
                    items={cart}
                    onRemove={removeFromCart}
                    onUpdateQuantity={updateCartQuantity}
                  />
                }
              />
              <Route
                path="/wishlist"
                element={
                  <Wishlist
                    favorites={favorites}
                    onAdd={addToCart}
                    onToggleFavorite={toggleFavorite}
                  />
                }
              />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route
                path="/privacy"
                element={
                  <LegalPage title="Privacy policy">
                    <p>
                      This website lets visitors browse the AustinVal Interprise
                      collection and contact the business. The phone, WhatsApp
                      and email links open the visitor&apos;s chosen app; a
                      message is only sent if the visitor chooses to send it.
                    </p>
                    <p>
                      Newsletter signup is not connected to a mailing service
                      yet. Submitting the form does not save or send your email.
                      Before signup is enabled, this notice must be updated to
                      explain how subscriber information is handled.
                    </p>
                  </LegalPage>
                }
              />
              <Route
                path="/terms"
                element={
                  <LegalPage title="Terms and conditions">
                    <p>
                      This website currently provides a product catalogue and
                      contact information. Adding an item to the shopping bag
                      does not place an order or reserve a product.
                    </p>
                    <p>
                      Online checkout is not available on this website. Full
                      purchase terms will be provided before online ordering is
                      enabled. For questions, please contact AustinVal Interprise.
                    </p>
                  </LegalPage>
                }
              />
              <Route path="/services" element={<Navigate to="/men" replace />} />
            </Routes>
          </Suspense>
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  );
}

export default App;
