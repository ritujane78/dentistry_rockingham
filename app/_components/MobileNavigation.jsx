"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { navigation } from "../_data/navigation";
import Arrow from "./Arrow";

function MobileMenuItem({ item, level = 0 }) {
  const hasChildren = item.children?.length > 0;
  const [isOpen, setIsOpen] = useState(false);

  if (!hasChildren) {
    return (
      <Link
        href={item.href}
        className={`block py-2.5 text-[12px] text-pine/75 ${
          level > 0 ? "pl-4" : ""
        }`}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <details
      className="border-b border-pine/10"
      open={isOpen}
      onToggle={(e) => setIsOpen(e.currentTarget.open)}
    >
      <summary
        className={`flex cursor-pointer list-none items-center justify-between py-3 text-[12px] font-semibold text-pine [&::-webkit-details-marker]:hidden ${
          level > 0 ? "pl-3" : ""
        }`}
      >
        {item.label}

        <span
          className={`inline-block text-moss transition-transform duration-300 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        >
          ↓
        </span>
      </summary>

      <div className="pb-2 pl-3">
        <Link
          href={item.href}
          className="block py-2 text-[11px] font-medium text-moss"
        >
          View all {item.label}
        </Link>

        {item.children.map((child) => (
          <MobileMenuItem key={child.label} item={child} level={level + 1} />
        ))}
      </div>
    </details>
  );
}

export default function MobileNavigation() {
  const menuRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        menuRef.current.open = false;
      }
    }

    document.addEventListener("click", handleOutsideClick);

    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, []);

  return (
    <details ref={menuRef} className="group relative md:hidden">
      <summary
        aria-label="Toggle navigation menu"
        className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full bg-forest text-white"
      >
        <span className="text-xl group-open:hidden">☰</span>
        <span className="hidden text-xl group-open:block">×</span>
      </summary>

      <div className="absolute right-0 top-full z-50 mt-4 max-h-[75vh] w-[min(88vw,360px)] overflow-y-auto border border-pine/10 bg-paper p-4 shadow-xl">
        {navigation.map((item) => (
          <MobileMenuItem key={item.label} item={item} />
        ))}

        <Link
          href="#contact"
          className="mt-5 flex items-center justify-between bg-forest px-4 py-4 text-[11px] font-semibold text-white"
        >
          Request an appointment
          <Arrow />
        </Link>
      </div>
    </details>
  );
}
