import Link from "next/link";
import { navItems, seo } from "@/lib/site-data";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b-4 border-black bg-[var(--neo-bg)]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 md:px-6">
        <Link
          href="/"
          className="inline-flex rotate-[-2deg] items-center border-4 border-black bg-[var(--neo-accent)] px-4 py-2 text-sm font-black uppercase tracking-[0.2em] shadow-[6px_6px_0_0_#000]"
          aria-label={`返回${seo.siteName}首页`}
        >
          {seo.siteName}
        </Link>
        <nav aria-label="主导航" className="flex flex-wrap items-center gap-3">
          {navItems.map((item) => {
            const isSectionLink = item.href.includes("#");

            return (
              <Link
                key={item.label}
                href={item.href}
                className="inline-flex min-h-11 items-center justify-center border-4 border-transparent px-3 py-2 text-sm font-black uppercase tracking-[0.2em] transition duration-100 ease-linear hover:border-black hover:bg-[var(--neo-secondary)] hover:shadow-[4px_4px_0_0_#000] focus-visible:border-black focus-visible:bg-[var(--neo-secondary)] focus-visible:outline-none"
                aria-label={isSectionLink ? `跳转到${item.label}区域` : `打开${item.label}页面`}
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
