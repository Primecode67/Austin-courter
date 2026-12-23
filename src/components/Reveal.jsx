import { useEffect, useRef } from "react";
import { gsap } from "../animations/gsap.js";

function Reveal({ children, className = "" }) {
  const elementRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        elementRef.current,
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: elementRef.current,
            start: "top 88%",
            once: true,
          },
        },
      );
    }, elementRef);

    return () => context.revert();
  }, []);

  return (
    <div ref={elementRef} className={className}>
      {children}
    </div>
  );
}

export default Reveal;
