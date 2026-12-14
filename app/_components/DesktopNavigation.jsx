
import { navigation } from "../_data/navigation";
import DesktopDropdown from "./DesktopDropDown";
import Link from "next/link";

export default function DesktopNavigation() {
  return (
    <nav
      aria-label="Main navigation"
      className="hidden h-full items-center gap-8 md:flex"
    >
      {navigation.map((item) => (
        <div
          key={item.label}
          className="group relative flex h-full items-center"
        >
          <Link
            href={item.href}
            className="flex items-center gap-2 text-[11px] font-medium text-pine/75 transition-colors hover:text-moss"
          >
            {item.label}

            {item.children?.length > 0 && (
              <span className="text-[10px] text-moss transition-transform duration-200 group-hover:rotate-180">
                ↓
              </span>
            )}
          </Link>

          {item.children?.length > 0 && (
            <DesktopDropdown items={item.children} />
          )}
        </div>
      ))}
    </nav>
  );
}
