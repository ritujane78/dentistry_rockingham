"use client";

import Image from "next/image";
import { useState } from "react";
import Arrow from "./_components/Arrow";

export default function WelcomeOverlay({ children }) {
  const [isLeaving, setIsLeaving] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  function openHomepage() {
    if (isLeaving) return;

    setIsLeaving(true);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.setTimeout(
      () => {
        setIsVisible(false);

        // Always start the homepage from the top
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: "smooth",
        });
      },
      reduceMotion ? 0 : 850,
    );
  }

  return (
    <>
      {children}

      {isVisible && (
        <button
          type="button"
          onClick={openHomepage}
          aria-label="Click to view the Rockingham Smiles homepage"
          className={`group fixed inset-0 z-50 flex min-h-screen w-full items-center justify-center overflow-hidden bg-pine px-6 py-16 text-center text-white transition-transform duration-[850ms] ease-[cubic-bezier(.76,0,.24,1)] motion-reduce:duration-0 ${
            isLeaving ? "-translate-y-full" : "translate-y-0"
          }`}
        >
          <Image
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=2400&q=90"
            alt="A bright, welcoming dental practice"
            fill
            priority
            sizes="100vw"
            className="pointer-events-none object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />

          {/* Burgundy and dusty rose image overlay */}
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#512638]/70 via-[#783B55]/55 to-[#512638]/90" />

          <span className="pointer-events-none relative z-10 mx-auto flex max-w-3xl flex-col items-center">
            <span className="mb-8 grid h-16 w-16 place-items-center rounded-full border border-white/80 bg-white/10 backdrop-blur-sm">
              <svg
                viewBox="0 0 40 40"
                className="h-11 w-11 fill-none stroke-white stroke-[1.8]"
                aria-hidden="true"
              >
                <path d="M4 27 15 10l7 10 4-5 10 12" />
                <path d="M16 20c0-3 2-5 5-5s5 2 5 5c0 4-2 6-3 9-.5 1-1 1-2 1s-1.5 0-2-1c-1-3-3-5-3-9Z" />
              </svg>
            </span>

            <span className="mb-4 text-[10px] font-semibold tracking-[.28em] text-white/85 sm:text-xs">
              CARE · COMFORT · CONFIDENCE
            </span>

            <span className="font-serif text-5xl leading-[1.02] tracking-[-.03em] sm:text-7xl md:text-8xl">
              Rockingham
              <br />
              <em className="font-normal">Smiles</em>
            </span>

            <span className="mt-6 max-w-lg text-sm leading-7 text-white/85 sm:text-base">
              A warm welcome to your Harrisonburg dental home.
            </span>

            <span className="mt-10 inline-flex items-center gap-3 border border-white/70 bg-white/10 px-6 py-4 text-[11px] font-semibold tracking-[.08em] backdrop-blur-sm transition group-hover:bg-white group-hover:text-pine sm:text-xs">
              CLICK THE IMAGE TO VIEW OUR HOMEPAGE
              <Arrow />
            </span>

            <span className="mt-5 text-[10px] tracking-[.12em] text-white/65">
              1741A ERICKSON AVE · HARRISONBURG, VA
            </span>
          </span>

          <span className="pointer-events-none absolute bottom-6 right-6 z-10 hidden text-[9px] tracking-[.14em] text-white/70 sm:block">
            ROCKINGHAMSMILES.ORG
          </span>
        </button>
      )}
    </>
  );
}
