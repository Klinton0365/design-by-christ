"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { logoutAction } from "../actions";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/admin" },
  { label: "Leads", href: "/admin/leads" },
  { label: "Services", href: "/admin/services" },
  { label: "Projects", href: "/admin/projects" },
  { label: "Blog", href: "/admin/blog" },
  { label: "FAQs", href: "/admin/faqs" },
  { label: "Newsletter", href: "/admin/newsletter" },
];

export default function AdminSidebar({ email }: { email: string }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <aside className="sticky top-0 z-30 flex w-full shrink-0 flex-col border-b border-border bg-surface px-4 py-4 sm:px-6 lg:h-dvh lg:w-[240px] lg:border-b-0 lg:border-r lg:px-6 lg:py-8">
      <div className="flex items-center justify-between gap-4 lg:block">
        <div className="shrink-0">
          <p className="font-heading text-[20px] text-ivory lg:text-[22px]">Design By Chris</p>
          <p className="font-body text-[13px] text-body lg:text-[14px]">Admin Panel</p>
        </div>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="admin-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border text-ivory hover:border-gold hover:text-gold lg:hidden"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="h-5 w-5">
            {menuOpen ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      <nav
        id="admin-navigation"
        aria-label="Admin pages"
        className={`${menuOpen ? "flex" : "hidden"} mt-4 max-h-[calc(100dvh-8rem)] min-h-0 flex-col gap-1 overflow-y-auto lg:mt-10 lg:flex lg:flex-1 lg:gap-2`}
      >
          {NAV_ITEMS.map((item) => {
            const active = item.href === "/admin"
              ? pathname === item.href
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`rounded-xl border-l-2 px-4 py-3 font-body text-[16px] transition-colors ${
                  active
                    ? "border-gold bg-base text-gold"
                    : "border-transparent text-body hover:bg-base hover:text-gold"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
      </nav>

      <div className={`${menuOpen ? "mt-4" : "hidden"} shrink-0 border-t border-border pt-4 lg:mt-6 lg:block lg:pt-5`}>
        <p className="mb-4 truncate font-body text-[14px] text-body">{email}</p>
        <form action={logoutAction}>
          <button
            type="submit"
            className="w-full rounded-xl border border-border px-4 py-3 text-left font-body text-[16px] text-body transition-colors hover:border-gold hover:text-gold"
          >
            Log out
          </button>
        </form>
      </div>
    </aside>
  );
}
