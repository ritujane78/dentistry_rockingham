export default function Brand({ light = false }) {
  return (
    <a
      href="/"
      aria-label="Rockingham Smiles home"
      className={`flex items-center gap-2.5 text-[13px] font-bold tracking-[.12em] ${
        light ? "text-paper" : "text-pine"
      }`}
    >
      <span
        className={`grid h-9 w-9 place-items-center rounded-full border ${
          light ? "border-paper" : "border-pine"
        }`}
      >
        <svg
          viewBox="0 0 40 40"
          className="h-7 w-7 fill-none stroke-current stroke-[1.8]"
          aria-hidden="true"
        >
          <path d="M4 27 15 10l7 10 4-5 10 12" />
          <path d="M16 20c0-3 2-5 5-5s5 2 5 5c0 4-2 6-3 9-.5 1-1 1-2 1s-1.5 0-2-1c-1-3-3-5-3-9Z" />
        </svg>
      </span>

      <span>
        ROCKINGHAM
        <small className="mt-1 block text-[7px] font-medium tracking-[.18em]">
          SMILES · HARRISONBURG, VA
        </small>
      </span>
    </a>
  );
}
