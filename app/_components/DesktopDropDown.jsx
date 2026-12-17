
import Link from "next/link";

function isActive(item, pathname) {
  if (item.href === pathname) return true;

  return item.children?.some((child) => isActive(child, pathname)) ?? false;
}

function DropdownItem({ item, pathname, onClose }) {
  const hasChildren = item.children?.length > 0;
  const active = isActive(item, pathname);
  const current = item.href === pathname;

  return (
    <div className="group/item relative">
      <Link
        href={item.href}
        onClick={onClose}
        aria-current={current ? "page" : undefined}
        className={`flex items-center justify-between gap-3 px-4 py-3 transition-colors ${
          active ? "bg-sage" : "hover:bg-sage"
        }`}
      >
        <span>
          <span
            className={`block text-[12px] font-semibold ${
              active ? "text-moss" : "text-pine"
            }`}
          >
            {item.label}
          </span>

          {item.description && (
            <span className="mt-1 block text-[10px] text-pine/55">
              {item.description}
            </span>
          )}
        </span>

        {hasChildren && (
          <span className="text-lg text-moss">›</span>
        )}
      </Link>

      {hasChildren && (
        <div className="invisible absolute left-full top-0 z-50 w-[260px] -translate-x-2 border border-pine/10 bg-paper p-2 opacity-0 shadow-[0_18px_45px_rgba(113,61,80,0.13)] transition-all duration-200 group-hover/item:visible group-hover/item:translate-x-0 group-hover/item:opacity-100 group-focus-within/item:visible group-focus-within/item:translate-x-0 group-focus-within/item:opacity-100">
          {item.children.map((child) => (
            <DropdownItem
              key={child.label}
              item={child}
              pathname={pathname}
              onClose={onClose}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function DesktopDropdown({
  items,
  pathname,
  isOpen,
  onClose,
}) {
  return (
    <div
      aria-hidden={!isOpen}
      className={`absolute left-0 top-full z-50 w-[310px] pt-3 transition-all duration-200 ${
        isOpen
          ? "visible translate-y-0 opacity-100"
          : "invisible translate-y-2 opacity-0 pointer-events-none"
      }`}
    >
      <div className="border border-pine/10 bg-paper p-2 shadow-[0_18px_45px_rgba(113,61,80,0.13)]">
        {items.map((item) => (
          <DropdownItem
            key={item.label}
            item={item}
            pathname={pathname}
            onClose={onClose}
          />
        ))}
      </div>
    </div>
  );
}
