import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { gsap } from "../animations/gsap.js";

const newsletterEndpoint = import.meta.env.VITE_NEWSLETTER_ENDPOINT;

function Footer() {
  const newsletterRef = useRef(null);
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        newsletterRef.current,
        { autoAlpha: 0, y: 20 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: newsletterRef.current,
            start: "top 90%",
            once: true,
          },
        },
      );
    }, newsletterRef);

    return () => context.revert();
  }, []);

  async function handleSubscribe(event) {
    event.preventDefault();

    if (!newsletterEndpoint) {
      setMessage({
        type: "error",
        text: "Newsletter signup isn't connected yet. Your email hasn't been saved.",
      });
      return;
    }

    setIsSubmitting(true);
    setMessage({ type: "", text: "" });

    try {
      const response = await fetch(newsletterEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName: firstName.trim(), email: email.trim() }),
      });

      if (!response.ok) {
        throw new Error(`Newsletter request failed with status ${response.status}`);
      }

      setMessage({
        type: "success",
        text: `Thank you${firstName.trim() ? `, ${firstName.trim()}` : ""}. You're on the list.`,
      });
      setFirstName("");
      setEmail("");
    } catch (error) {
      console.error("Newsletter signup failed:", error);
      setMessage({
        type: "error",
        text: "We couldn't complete your signup. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <motion.footer
      className="bg-cream px-[6%] py-12 sm:py-16"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
    >
      <section
        ref={newsletterRef}
        className="border-b border-black/10 pb-12 sm:pb-14"
        aria-labelledby="newsletter-heading"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-[10px] tracking-[0.2em] text-[#77736d] uppercase">
            Notes from the studio
          </p>
          <h2
            id="newsletter-heading"
            className="font-display text-3xl font-light tracking-wide sm:text-4xl"
          >
            JOIN THE AUSTINVAL WORLD.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-[#77736d]">
            Subscribe for considered updates, new collections and stories from
            AustinVal Interprise.
          </p>

          <form
            className="mx-auto mt-7 grid max-w-2xl gap-3 text-left sm:grid-cols-[1fr_1.4fr_auto]"
            onSubmit={handleSubscribe}
          >
            <label className="sr-only" htmlFor="newsletter-first-name">
              First name (optional)
            </label>
            <input
              id="newsletter-first-name"
              className="min-w-0 border border-black/15 bg-white/50 px-4 py-3 text-sm outline-none transition-colors placeholder:text-[#77736d] focus:border-ink"
              type="text"
              name="firstName"
              placeholder="First name (optional)"
              autoComplete="given-name"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
              disabled={isSubmitting}
            />
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              className="min-w-0 border border-black/15 bg-white/50 px-4 py-3 text-sm outline-none transition-colors placeholder:text-[#77736d] focus:border-ink"
              type="email"
              name="email"
              placeholder="Email address"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={isSubmitting}
            />
            <motion.button
              className="bg-ink px-6 py-3 text-[10px] tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#393733] disabled:cursor-wait disabled:opacity-60"
              type="submit"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Joining..." : "Subscribe"}
            </motion.button>
          </form>

          <AnimatePresence mode="wait">
            {message.text && (
              <motion.p
                key={message.type}
                className={`mt-4 text-xs ${message.type === "error" ? "text-[#8b3d32]" : "text-[#3e5a43]"}`}
                role={message.type === "error" ? "alert" : "status"}
                aria-live="polite"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                {message.text}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </section>

      <div className="grid gap-10 border-b border-black/10 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link className="font-display text-sm tracking-[0.16em]" to="/">
            AUSTINVAL INTERPRISE
          </Link>
          <p className="mt-4 max-w-xs text-xs leading-6 text-[#77736d]">
            Considered pieces for everyday life. Made with intention, designed
            to last.
          </p>
        </div>

        <div>
          <h2 className="mb-4 text-[10px] tracking-[0.15em] uppercase">
            Explore
          </h2>
          <div className="flex flex-col gap-3 text-xs text-[#77736d]">
            <Link className="transition-colors hover:text-ink" to="/men">Shop men</Link>
            <Link className="transition-colors hover:text-ink" to="/women">Shop women</Link>
            <Link className="transition-colors hover:text-ink" to="/about">Our story</Link>
            <Link className="transition-colors hover:text-ink" to="/contact">Contact</Link>
            <Link className="transition-colors hover:text-ink" to="/cart">Shopping bag</Link>
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-[10px] tracking-[0.15em] uppercase">
            Client care
          </h2>
          <div className="flex flex-col gap-3 text-xs text-[#77736d]">
            <a className="transition-colors hover:text-ink" href="tel:09036306466">
              09036306466
            </a>
            <a
              className="transition-colors hover:text-ink"
              href="https://wa.me/2349036306466"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
            <a
              className="break-all transition-colors hover:text-ink"
              href="mailto:udochukwukulume2077@gmail.com"
            >
              udochukwukulume2077@gmail.com
            </a>
            <Link className="transition-colors hover:text-ink" to="/contact">
              Shipping questions
            </Link>
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-[10px] tracking-[0.15em] uppercase">
            Information
          </h2>
          <div className="flex flex-col gap-3 text-xs text-[#77736d]">
            <Link className="transition-colors hover:text-ink" to="/privacy">
              Privacy policy
            </Link>
            <Link className="transition-colors hover:text-ink" to="/terms">
              Terms and conditions
            </Link>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-between gap-3 pt-6 text-[10px] text-[#77736d]">
        <span>© {new Date().getFullYear()} AustinVal Interprise</span>
        <span>Designed for everyday, made to be kept.</span>
      </div>
    </motion.footer>
  );
}

export default Footer;
