
"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "../_data/navigation";
import Arrow from "./Arrow";

function isActive(item, pathname) {
  if (item.href === pathname) return true;

  return item.children?.some((child) => isActive(child, pathname)) ?? false;
}


function MobileMenuItem({ item, level = 0, pathname }) {
  const hasChildren = item.children?.length > 0;
  const active = isActive(item, pathname);
  const current = item.href === pathname;

  if (!hasChildren) {
    return (
      <Link
        href={item.href}
        aria-current={current ? "page" : undefined}
        className={`block py-2.5 text-[12px] transition-colors ${
          level > 0 ? "pl-4" : ""
        } ${
          current
            ? "font-semibold text-moss underline decoration-moss decoration-1 underline-offset-4"
            : "text-pine/75 hover:text-moss hover:underline hover:underline-offset-4"
        }`}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <details className="border-b border-pine/10">
      <summary
        className={`flex cursor-pointer list-none items-center justify-between py-3 text-[12px] [&::-webkit-details-marker]:hidden ${
          level > 0 ? "pl-3" : ""
        } ${
          active
            ? "font-semibold text-moss underline decoration-moss decoration-1 underline-offset-4"
            : "font-semibold text-pine"
        }`}
      >
        {item.label}

        <span className="inline-block text-moss transition-transform duration-300 group-open:rotate-180">
          ↓
        </span>
      </summary>

      <div className="pb-2 pl-3">
        <Link
          href={item.href}
          aria-current={current ? "page" : undefined}
          className={`block py-2 text-[11px] font-medium ${
            current
              ? "text-moss underline decoration-moss decoration-1 underline-offset-4"
              : "text-moss/70 hover:text-moss"
          }`}
        >
          View all {item.label}
        </Link>

        {item.children.map((child) => (
          <MobileMenuItem
            key={child.label}
            item={child}
            level={level + 1}
            pathname={pathname}
          />
        ))}
      </div>
    </details>
  );
}



export default function MobileNavigation() {
  const menuRef = useRef(null);
  const pathname = usePathname();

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

  function handleMenuToggle(event) {
    if (!event.currentTarget.open) {
      menuRef.current
        ?.querySelectorAll("details")
        .forEach((details) => {
          details.open = false;
        });
    }
  }

  return (
    <details
      ref={menuRef}
      className="group relative md:hidden"
      onToggle={handleMenuToggle}
    >
      <summary
        aria-label="Toggle navigation menu"
        className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full bg-forest text-white"
      >
        <span className="text-xl group-open:hidden">☰</span>
        <span className="hidden text-xl group-open:block">×</span>
      </summary>

      <div className="absolute right-0 top-full z-50 mt-4 max-h-[75vh] w-[min(88vw,360px)] overflow-y-auto border border-pine/10 bg-paper p-4 shadow-xl">
        {navigation.map((item) => (
          <MobileMenuItem
            key={item.label}
            item={item}
            pathname={pathname}
          />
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
