import { Link } from "react-router-dom";

function LegalPage({ title, children }) {
  return (
    <main className="bg-cream px-[7%] py-16 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <p className="mb-4 text-[10px] tracking-[0.2em] text-[#77736d] uppercase">
          AustinVal Interprise
        </p>
        <h1 className="font-display text-4xl font-light tracking-wide sm:text-6xl">
          {title}
        </h1>
        <div className="mt-8 space-y-5 text-sm leading-7 text-[#66615b]">
          {children}
        </div>
        <Link
          className="mt-10 inline-block border-b border-black/40 pb-1 text-[10px] tracking-[0.15em] uppercase transition-colors hover:border-black"
          to="/contact"
        >
          Contact us
        </Link>
      </div>
    </main>
  );
}

export default LegalPage;
