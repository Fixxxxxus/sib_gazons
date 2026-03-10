"use client";

import Link from "next/link";
import Image from "next/image";
import { asset } from "@/lib/assetPath";
import { usePathname } from "next/navigation";
import { useState } from "react";

const nav = [
  { href: "/", label: "Главная" },
  { href: "/gazon", label: "Газон" },
  { href: "/ozelenenie-b2c", label: "Озеленение" },
  { href: "/b2b", label: "B2B" },
  { href: "/pitomnik", label: "Питомник" },
  { href: "/sadovye-centry", label: "Садовые центры" },
  { href: "/sluzhba-zaboty", label: "Служба заботы" },
  { href: "/expert", label: "Экспертный центр" },
  { href: "/catalog", label: "Каталог" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-primary/5 bg-cream/80 backdrop-blur-xl">
      <div className="container-narrow flex h-20 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-3 font-display text-xl font-bold tracking-tight text-primary transition hover:text-primary-light"
        >
          <Image
            src={asset("/logo.png")}
            alt="Озеленение территорий"
            width={48}
            height={48}
            className="h-10 w-10 shrink-0 object-contain sm:h-12 sm:w-12"
          />
          <span>Озеленение территорий</span>
        </Link>
        <nav className="hidden lg:flex lg:items-center lg:gap-1">
          {nav.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`relative rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                pathname === href ? "text-primary" : "text-ink-soft hover:text-primary"
              }`}
            >
              {pathname === href && (
                <span className="absolute inset-0 rounded-full bg-primary-muted" aria-hidden />
              )}
              <span className="relative">{label}</span>
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full text-ink-soft transition hover:bg-primary-muted hover:text-primary"
          onClick={() => setOpen((o) => !o)}
          aria-label="Меню"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      {open && (
        <div className="border-t border-primary/5 bg-cream px-5 py-6 lg:hidden">
          <nav className="flex flex-col gap-1">
            {nav.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-3 text-base font-medium transition ${
                  pathname === href ? "bg-primary-muted text-primary" : "text-ink-soft hover:bg-primary-muted hover:text-primary"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
