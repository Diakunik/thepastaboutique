import Link from "next/link";
import { CATEGORIES, type CategorySlug } from "@/lib/site";

const NAV: { href: string; label: string; finder?: boolean }[] = [
  { href: "/category/pasta/", label: CATEGORIES.pasta.nav },
  { href: "/category/knives/", label: CATEGORIES.knives.nav },
  { href: "/category/ovens/", label: CATEGORIES.ovens.nav },
  { href: "/category/boards/", label: CATEGORIES.boards.nav },
  { href: "/category/care/", label: CATEGORIES.care.nav },
  { href: "/comparisons/", label: "Comparisons" },
  { href: "/finder/", label: "Finder", finder: true },
  { href: "/about/", label: "About" },
];

export default function Header({ current }: { current?: string }) {
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="logo" href="/" aria-label="The Pasta Boutique, home">
          <img src="/brand/logo_wordmark_black.png" alt="The Pasta Boutique" width={1600} height={234} />
        </Link>
        <nav className="nav" aria-label="Main">
          {NAV.map((item) => {
            const active = current === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={item.finder ? "nav-finder" : active ? "is-active" : undefined}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

export type { CategorySlug };
