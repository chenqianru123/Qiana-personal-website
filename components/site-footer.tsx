import Link from "next/link";
import { profile, seo } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t-4 border-black bg-black text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 md:flex-row md:items-end md:justify-between md:px-6">
        <div className="space-y-3">
          <p className="inline-flex rotate-[-1deg] border-4 border-white bg-[var(--neo-accent)] px-3 py-2 text-sm font-black uppercase tracking-[0.2em] text-black">
            {seo.siteName}
          </p>
          <p className="max-w-2xl text-sm font-bold leading-relaxed text-white">
            这是一个中文求职个人网站模板。后续你只需要替换内容配置，就可以把它变成真正属于你的站点。
          </p>
        </div>
        <div className="space-y-2 text-sm font-bold">
          <p>联系入口</p>
          {profile.contacts.map((contact) => (
            <Link
              key={contact.label}
              href={contact.href}
              className="block underline decoration-4 underline-offset-4 transition hover:text-[var(--neo-secondary)] focus-visible:text-[var(--neo-secondary)] focus-visible:outline-none"
            >
              {contact.label}：{contact.note}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
