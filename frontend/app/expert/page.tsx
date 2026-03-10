import Link from "next/link";

const topics = [
  { slug: "gazon", label: "Газон" },
  { slug: "hvoynye", label: "Хвойные" },
  { slug: "listvennye", label: "Лиственные деревья" },
  { slug: "kustarniki", label: "Кустарники" },
  { slug: "cvety", label: "Цветы" },
  { slug: "zashita", label: "Защита растений" },
  { slug: "kalendar", label: "Календарь работ" },
  { slug: "b2b", label: "B2B решения" },
];

export default function ExpertPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-hero py-section">
        <div className="absolute inset-0 bg-gradient-mesh opacity-90" aria-hidden />
        <div className="container-narrow relative z-10">
          <p className="section-label text-white/80">База знаний</p>
          <h1 className="mt-3 font-display text-display-2xl font-extrabold text-white">
            Экспертный центр «Сибирские газоны»
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90">
            Практическая база знаний по озеленению и уходу в условиях Сибири.
          </p>
        </div>
      </section>

      <section className="py-section">
        <div className="container-narrow">
          <p className="section-label">Темы</p>
          <h2 className="mt-3 section-heading">Фильтр по темам</h2>
          <div className="mt-12 flex flex-wrap gap-3">
            {topics.map(({ slug, label }) => (
              <Link
                key={slug}
                href={`/expert/articles?topic=${slug}`}
                className="rounded-full border border-primary/10 bg-white px-5 py-2.5 text-sm font-medium text-ink-soft shadow-soft transition hover:border-primary/20 hover:bg-primary-muted hover:text-primary"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-section">
        <div className="container-narrow">
          <p className="section-label">Сезон</p>
          <h2 className="mt-3 section-heading">Актуально сейчас</h2>
          <p className="mt-6 max-w-2xl text-ink-muted leading-relaxed">
            Статьи по сезону подтягиваются автоматически. Весной — подкормка и аэрация газона, обработка хвойных. Летом — уход в жару, болезни. Осенью — посадка крупномеров, подготовка к зиме.
          </p>
          <div className="mt-10">
            <Link href="/expert/articles" className="btn-primary">
              Все статьи
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
