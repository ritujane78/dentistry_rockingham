"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "../_data/navigation";
import Arrow from "./Arrow";

function isActive(item, pathname) {
  if (item.href === pathname) return true;

  return item.children?.some((child) => isActive(child, pathname)) ?? false;
}

function MobileMenuItem({
  item,
  level = 0,
  pathname,
  openItems,
  toggleItem,
  closeAll,
  parentKey = "",
}) {
  const hasChildren = item.children?.length > 0;
  const active = isActive(item, pathname);
  const current = item.href === pathname;
  const itemKey = parentKey ? `${parentKey}/${item.label}` : item.label;

  const isOpen = !!openItems[itemKey];

  if (!hasChildren) {
    return (
      <Link
        href={item.href}
        onClick={closeAll}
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
    <div className="border-b border-pine/10">
      <button
  type="button"
  aria-expanded={isOpen}
  aria-label={`${isOpen ? "Close" : "Open"} ${item.label} submenu`}
  onClick={() => toggleItem(item.label, parentKey)}
  className={`flex w-full items-center justify-between py-3 text-left ${
    level > 0 ? "pl-3" : ""
  }`}
>
  <span
    className={`text-[12px] ${
      active
        ? "font-semibold text-moss underline decoration-moss decoration-1 underline-offset-4"
        : "font-semibold text-pine hover:text-moss"
    }`}
  >
    {item.label}
  </span>

  <span
    className={`flex h-8 w-8 items-center justify-center text-moss transition-transform duration-300 ${
      isOpen ? "rotate-180" : "rotate-0"
    }`}
  >
    ↓
  </span>
</button>

      {isOpen && (
        <div className="pb-2 pl-3">
          <Link
            href={item.href}
            onClick={closeAll}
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
              openItems={openItems}
              toggleItem={toggleItem}
              closeAll={closeAll}
              parentKey={itemKey}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function MobileNavigation() {
  const menuRef = useRef(null);
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [openItems, setOpenItems] = useState({});

  function closeAll() {
    setMenuOpen(false);
    setOpenItems({});
  }

  function toggleItem(label, parentKey = "") {
    const key = parentKey ? `${parentKey}/${label}` : label;

    setOpenItems((previous) => {
      const next = { ...previous };

      if (next[key]) {
        // Close this dropdown and all its descendants
        Object.keys(next).forEach((itemKey) => {
          if (itemKey === key || itemKey.startsWith(`${key}/`)) {
            delete next[itemKey];
          }
        });
      } else {
        // Close only siblings at the same level
        const parentPrefix = parentKey ? `${parentKey}/` : "";

        Object.keys(next).forEach((itemKey) => {
          const isSameLevel =
            itemKey.startsWith(parentPrefix) &&
            !itemKey.slice(parentPrefix.length).includes("/");

          if (isSameLevel) {
            delete next[itemKey];
          }
        });

        next[key] = true;
      }

      return next;
    });
  }

  useEffect(() => {
    function handleOutsideClick(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        closeAll();
      }
    }

    document.addEventListener("click", handleOutsideClick);

    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, []);

  useEffect(() => {
    closeAll();
  }, [pathname]);

  return (
    <div ref={menuRef} className="relative md:hidden">
      <button
        type="button"
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
        onClick={() => {
          if (menuOpen) {
            closeAll();
          } else {
            setMenuOpen(true);
          }
        }}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-xl text-white"
      >
        {menuOpen ? "×" : "☰"}
      </button>

      {menuOpen && (
        <div className="absolute right-0 top-full z-50 mt-4 max-h-[75vh] w-[min(88vw,360px)] overflow-y-auto border border-pine/10 bg-paper p-4 shadow-xl">
          {navigation.map((item) => (
            <MobileMenuItem
              key={item.label}
              item={item}
              pathname={pathname}
              openItems={openItems}
              toggleItem={toggleItem}
              closeAll={closeAll}
            />
          ))}

          <Link
            href="#contact"
            onClick={closeAll}
            className="mt-5 flex items-center justify-between bg-forest px-4 py-4 text-[11px] font-semibold text-white"
          >
            Request an appointment
            <Arrow />
          </Link>
        </div>
      )}
    </div>
  );
}
