
import Link from "next/link";

function DropdownItem({ item }) {
  const hasChildren = item.children?.length > 0;

  return (
    <div className="group/item relative">
      <Link
        href={item.href}
        className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-sage"
      >
        <span>
          <span className="block text-[12px] font-semibold text-pine">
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
            <DropdownItem key={child.label} item={child} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function DesktopDropdown({ items }) {
  return (
    <div className="invisible absolute left-0 top-full z-50 w-[310px] translate-y-2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
      <div className="border border-pine/10 bg-paper p-2 shadow-[0_18px_45px_rgba(113,61,80,0.13)]">
        {items.map((item) => (
          <DropdownItem key={item.label} item={item} />
        ))}
      </div>
    </div>
  );
}
