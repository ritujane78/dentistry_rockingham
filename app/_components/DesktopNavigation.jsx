
"use client";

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

  return (
    <nav
      aria-label="Main navigation"
      className="hidden h-full items-center gap-8 md:flex"
    >
      {navigation.map((item) => {
        const active = isActive(item, pathname);

        return (
          <div
            key={item.label}
            className="group relative flex h-full items-center"
          >
            <Link
              href={item.href}
              aria-current={item.href === pathname ? "page" : undefined}
              className={`flex items-center gap-2 text-[11px] font-medium transition-colors hover:text-moss hover:underline hover:decoration-moss hover:decoration-1 hover:underline-offset-4 ${
                active
                  ? "text-moss underline decoration-moss decoration-1 underline-offset-4"
                  : "text-pine/75"
              }`}
            >
              {item.label}

              {item.children?.length > 0 && (
                <span
                  className={`text-[10px] transition-transform duration-200 group-hover:rotate-180 ${
                    active ? "text-moss" : "text-moss"
                  }`}
                >
                  ↓
                </span>
              )}
            </Link>

            {item.children?.length > 0 && (
              <DesktopDropdown
                items={item.children}
                pathname={pathname}
              />
            )}
          </div>
        );
      })}
    </nav>
  );
}
