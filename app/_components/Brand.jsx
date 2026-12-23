import Link from "next/link";
import Logo from "./Logo";

export default function Brand({ light = false }) {
  return (
    <Link
      href="/"
      aria-label="Rockingham Smiles home"
      className={`flex items-center gap-2.5 text-[12px] font-bold tracking-[.12em] ${
        light ? "text-paper" : "text-pine"
      }`}
    >
      <span
        className={`grid h-12 w-12 bg-pine place-items-center rounded-full  ${
          light ? "border-paper" : "border-pine"
        }`}
      >
        <Logo />
      </span>

      <span>
        ROCKINGHAM SMILES
        <small className="text-end mt-1 block text-[10px] font-medium tracking-[.18em]">
          HARRISONBURG, VA
        </small>
      </span>
    </Link>
  );
}