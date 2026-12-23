
import Link from "next/link";
import Brand from "./Brand";
import Navbar from "./Navbar";
import Arrow from "./Arrow";

export default function Header() {
  return (
    <>

      <header className="relative z-40 flex h-[76px] items-center justify-between border-b border-pine/[0.06] bg-cream px-[6%] md:h-[96px] lg:px-[7.2%]">
        <Brand />

        <Navbar />

        <Link
          href="#contact"
          className="hidden items-center gap-4 bg-forest px-5 py-3.5 text-[11px] font-semibold text-white transition-colors hover:bg-pine md:flex"
        >
          Request an appointment
          <Arrow />
        </Link>
      </header>
    </>
  );
}
