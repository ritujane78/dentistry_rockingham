
import Link from "next/link";
import Brand from "./Brand";

export default function Footer() {
  return (
    <footer className="bg-pine px-[7%] pb-5 pt-8 text-paper sm:px-[8%] sm:pt-11 md:px-[10%] md:pt-[58px]">
      <div className="grid gap-5 border-b border-white/15 pb-7 sm:gap-6 sm:pb-10 md:grid-cols-[1fr_1fr_2fr]">
        <Brand light />

        <p className="mb-0 font-serif text-[17px] leading-[1.5] text-white/75">
          Care. Comfort.
          <br />
          Confidence.
        </p>

        <div className="grid grid-cols-2 gap-x-5 gap-y-6 text-[9px] leading-[1.7] text-white/80 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-6">
          <div className="flex flex-col gap-2">
            <span className="mb-1 text-[7px] tracking-[.13em] text-white/60">
              COME SAY HELLO
            </span>

            <a href="https://maps.google.com/?q=1741A+Erickson+Ave+Harrisonburg+VA+22801">
              1741A Erickson Ave
              <br />
              Harrisonburg, VA 22801
            </a>

            <a href="tel:+15404333747">(540) 433-3747</a>

            <a href="mailto:info@rockinghamsmiles.org">
              info@rockinghamsmiles.org
            </a>
          </div>

          <div className="flex flex-col gap-2">
            <span className="mb-1 text-[7px] tracking-[.13em] text-white/60">
              TAKE A LOOK
            </span>

            <Link href="#care">Our care</Link>
            <Link href="#about">Our team</Link>
            <Link href="#contact">Contact us</Link>
          </div>

          <div className="col-span-2 flex flex-col gap-2 sm:col-span-1">
            <span className="mb-1 text-[7px] tracking-[.13em] text-white/60">
              ONLINE
            </span>

            <a href="https://rockinghamsmiles.org/">
              rockinghamsmiles.org
            </a>

            <Link href="#contact">Request a visit</Link>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-3 pt-4 text-[7px] tracking-[.13em] text-white/60 sm:flex-nowrap sm:gap-0">
        <span>© {new Date().getFullYear()} ROCKINGHAM SMILES</span>

        <span>
          CARE · COMFORT · CONFIDENCE{" "}
          <b className="text-moss">✳</b>
        </span>

        <Link href="#">PRIVACY</Link>
      </div>
    </footer>
  );
}
