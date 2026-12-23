import { motion } from "framer-motion";

function Contact() {
  return (
    <div>
      <section className="bg-cream px-[7%] py-16 text-center sm:py-24">
        <p className="mb-4 text-[10px] tracking-[0.2em] text-[#77736d] uppercase">
          Here to help
        </p>
        <h1 className="font-display text-4xl font-light tracking-wide sm:text-6xl">
          Contact us
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#66615b]">
          Questions about a piece, your order or finding the right fit? We would
          love to hear from you.
        </p>
      </section>

      <section className="mx-auto grid max-w-5xl gap-12 px-[7%] py-16 md:grid-cols-2 md:gap-20">
        <div>
          <h2 className="font-display text-2xl font-light">Client care</h2>
          <p className="mt-4 text-sm leading-7 text-[#66615b]">
            For product, order and general enquiries, contact our team using
            the details below.
          </p>
          <div className="mt-6 flex flex-col items-start gap-4 text-sm">
            <a
              className="border-b border-black/30 pb-1 transition-colors hover:border-black"
              href="tel:09036306466"
            >
              09036306466
            </a>
            <a
              className="border-b border-black/30 pb-1 transition-colors hover:border-black"
              href="https://wa.me/2349036306466"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp: +2349036306466
            </a>
            <a
              className="break-all border-b border-black/30 pb-1 transition-colors hover:border-black"
              href="mailto:udochukwukulume2077@gmail.com"
            >
              udochukwukulume2077@gmail.com
            </a>
          </div>
          <p className="mt-8 text-xs leading-6 text-[#77736d]">
            The contact form opens your email app so you can send your message.
            Online order checkout is not available yet.
          </p>
        </div>

        <motion.form
          action="mailto:udochukwukulume2077@gmail.com"
          method="post"
          encType="text/plain"
          className="space-y-6"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <label className="block text-[10px] tracking-[0.12em] uppercase">
            Your name
            <input
              className="mt-2 block w-full border-b border-black/20 bg-transparent px-0 py-3 text-sm outline-none transition-colors focus:border-ink"
              name="name"
              type="text"
              autoComplete="name"
              required
            />
          </label>
          <label className="block text-[10px] tracking-[0.12em] uppercase">
            Email address
            <input
              className="mt-2 block w-full border-b border-black/20 bg-transparent px-0 py-3 text-sm outline-none transition-colors focus:border-ink"
              name="email"
              type="email"
              autoComplete="email"
              required
            />
          </label>
          <label className="block text-[10px] tracking-[0.12em] uppercase">
            How can we help?
            <textarea
              className="mt-2 block w-full resize-y border-b border-black/20 bg-transparent px-0 py-3 text-sm outline-none transition-colors focus:border-ink"
              name="message"
              rows="4"
              required
            />
          </label>
          <motion.button
            className="bg-ink px-7 py-4 text-[10px] tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#393733]"
            type="submit"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Open email to send
          </motion.button>
        </motion.form>
      </section>
    </div>
  );
}

export default Contact;
