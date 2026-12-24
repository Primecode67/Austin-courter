import Reveal from "../components/Reveal.jsx";
import { motion } from "framer-motion";

function About() {
  return (
    <div>
      <section className="grid min-h-[520px] items-center bg-cream px-[7%] py-20 md:grid-cols-2 md:gap-16">
        <Reveal>
          <p className="mb-4 text-[10px] tracking-[0.2em] text-[#77736d] uppercase">
            A considered point of view
          </p>
          <h1 className="font-display text-4xl leading-tight font-light tracking-wide sm:text-6xl">
            The beauty of
            <br />
            less, made well.
          </h1>
          <p className="mt-7 max-w-lg text-sm leading-7 text-[#66615b]">
            AustinVal Interprise began with a simple idea: getting dressed should feel
            effortless. We create modern clothing with clean lines, thoughtful
            details and a sense of ease that stays with you.
          </p>
        </Reveal>
        <Reveal className="mt-10 overflow-hidden bg-[#e8e3dc] md:mt-0">
          <motion.img
            className="aspect-[4/5] h-full w-full object-cover"
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=85"
            alt="Model wearing a minimal AustinVal Interprise look"
            loading="lazy"
            initial={{ opacity: 0, scale: 1.035 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          />
        </Reveal>
      </section>

      <section className="px-[7%] py-20 sm:py-28">
        <Reveal>
          <p className="mb-4 text-center text-[10px] tracking-[0.2em] text-[#77736d] uppercase">
            Our approach
          </p>
          <h2 className="mx-auto max-w-3xl text-center font-display text-3xl leading-tight font-light sm:text-5xl">
            Thoughtful design.<br />A wardrobe that works harder.
          </h2>
        </Reveal>
        <div className="mx-auto mt-14 grid max-w-5xl gap-10 text-sm leading-7 text-[#66615b] md:grid-cols-3">
          <Reveal>
            <h3 className="mb-3 text-xs tracking-[0.13em] text-ink uppercase">
              Considered
            </h3>
            <p>Every piece starts with a clear purpose, a thoughtful cut and details that feel right.</p>
          </Reveal>
          <Reveal>
            <h3 className="mb-3 text-xs tracking-[0.13em] text-ink uppercase">
              Versatile
            </h3>
            <p>Easy shapes and quiet colors designed to come together naturally, season after season.</p>
          </Reveal>
          <Reveal>
            <h3 className="mb-3 text-xs tracking-[0.13em] text-ink uppercase">
              Personal
            </h3>
            <p>A modern uniform should leave room for you. We keep the design simple and the styling yours.</p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default About;
