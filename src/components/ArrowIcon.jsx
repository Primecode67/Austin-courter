function ArrowIcon({ diagonal = false, className = "" }) {
  const directionClass = diagonal ? "rotate-[-45deg]" : "";

  return (
    <svg
      className={`h-[17px] w-[17px] shrink-0 ${directionClass} ${className}`}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.5 10h12m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default ArrowIcon;
