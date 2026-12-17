
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "../_data/navigation";
import DesktopDropdown from "./DesktopDropDown";

function isActive(item, pathname) {
  if (item.href === pathname) return true;

  return item.children?.some((child) => isActive(child, pathname)) ?? false;
}

export default function DesktopNavigation() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState(null);

  function closeDropdown() {
    setOpenDropdown(null);
  }

  return (
    <nav
      aria-label="Main navigation"
      className="hidden h-full items-center gap-8 md:flex"
    >
      {navigation.map((item) => {
        const active = isActive(item, pathname);
        const hasChildren = item.children?.length > 0;
        const isOpen = openDropdown === item.label;

        return (
          <div
            key={item.label}
            className="relative flex h-full items-center"
            onMouseEnter={() => {
              if (hasChildren) setOpenDropdown(item.label);
            }}
            onMouseLeave={closeDropdown}
            onFocus={() => {
              if (hasChildren) setOpenDropdown(item.label);
            }}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                closeDropdown();
              }
            }}
          >
            <Link
              href={item.href}
              onClick={closeDropdown}
              className={`flex items-center gap-2 text-[11px] font-medium transition-colors hover:text-moss hover:underline hover:decoration-moss hover:decoration-1 hover:underline-offset-4 ${
                active
                  ? "text-moss underline decoration-moss decoration-1 underline-offset-4"
                  : "text-pine/75"
              }`}
            >
              {item.label}

              {hasChildren && (
                <span
                  className={`inline-block text-[10px] text-moss transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                >
                  ↓
                </span>
              )}
            </Link>

            {hasChildren && (
              <DesktopDropdown
                items={item.children}
                pathname={pathname}
                isOpen={isOpen}
                onClose={closeDropdown}
              />
            )}
          </div>
        );
      })}
    </nav>
  );
}
