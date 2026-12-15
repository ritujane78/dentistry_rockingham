export default function Logo({ className = "h-7 w-7" }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={`${className} fill-none stroke-current stroke-[1.8]`}
      aria-hidden="true"
    >
      <path d="M4 27 15 10l7 10 4-5 10 12" />
      <path d="M16 20c0-3 2-5 5-5s5 2 5 5c0 4-2 6-3 9-.5 1-1 1-2 1s-1.5 0-2-1c-1-3-3-5-3-9Z" />
    </svg>
  );
}