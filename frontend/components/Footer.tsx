import Link from "next/link";

const links = [
  { href: "/gazon", label: "Рулонный газон" },
  { href: "/ozelenenie-b2c", label: "Озеленение участков" },
  { href: "/b2b", label: "B2B" },
  { href: "/pitomnik", label: "Питомник" },
  { href: "/sadovye-centry", label: "Садовые центры" },
  { href: "/sluzhba-zaboty", label: "Служба заботы" },
  { href: "/expert", label: "База знаний" },
  { href: "/catalog", label: "Каталог растений" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-primary/10 bg-primary-dark text-white">
      <div className="container-narrow py-section">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="font-display text-xl font-bold tracking-tight text-white">
              Озеленение территорий
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/75">
              Производство рулонного газона, питомник растений и современные садовые центры.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-light/90">
              Разделы
            </p>
            <ul className="mt-4 space-y-2.5">
              {links.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-white/80 transition hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-light/90">
              Контакты
            </p>
            <p className="mt-4 text-sm text-white/75">
              Телефон и адреса — в разделах сайта и садовых центрах.
            </p>
          </div>
        </div>
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-center text-sm text-white/60 sm:text-left">
            © {new Date().getFullYear()} Озеленение территорий. Производственный холдинг с цифровой экосистемой.
          </p>
        </div>
      </div>
    </footer>
  );
}
