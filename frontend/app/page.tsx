import Link from "next/link";
import Image from "next/image";
import { HeroVideo } from "@/components/HeroVideo";
import { asset } from "@/lib/assetPath";

// Карточки направлений — фото из public/images/directions/ (сгенерированы под тематику)
const directions = [
  { href: "/gazon", title: "Рулонный газон", desc: "Собственное производство. Отгрузка до 8 000 м² в день.", image: "/images/directions/lawn.jpg", alt: "Рулонный газон, зелёное поле" },
  { href: "/ozelenenie-b2c", title: "Озеленение частных участков", desc: "От мини-проекта до реализации под ключ.", image: "/images/directions/garden.jpg", alt: "Озеленённый частный участок" },
  { href: "/b2b", title: "Комплексное озеленение B2B", desc: "Работаем с девелоперами, УК, подрядчиками.", image: "/images/directions/b2b.jpg", alt: "Озеленение коммерческих объектов" },
  { href: "/pitomnik", title: "Питомник и тепличный комбинат", desc: "Собственное выращивание деревьев, кустарников и цветов.", image: "/images/directions/nursery.jpg", alt: "Питомник растений" },
  { href: "/sadovye-centry", title: "Садовые центры", desc: "Ассортимент, новинки, цифровая карта клиента.", image: "/images/directions/flowers.jpg", alt: "Садовый центр, цветы и растения" },
];

const trustItems = [
  "Производственные площади,\nа не перекупка",
  "Технологии выращивания",
  "Собственная агрономическая служба",
  "Контроль качества\nи служба заботы после покупки",
];

export default function HomePage() {
  return (
    <div>
      {/* Hero — видео фон: преображение участка (или таймлапс травы по умолчанию) */}
      <section className="relative min-h-[90vh] overflow-hidden bg-primary-dark">
        <HeroVideo />
        <div className="absolute inset-0 grain" aria-hidden />
        <div className="container-narrow relative z-10 flex min-h-[90vh] flex-col justify-center py-section">
          <p className="section-label text-white/80">Производственный холдинг</p>
          <h1 className="mt-4 font-display text-display-2xl font-extrabold text-white text-balance">
            Озеленение территорий
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">
            Производство рулонного газона, питомник растений и современные садовые центры.
          </p>
          <div className="mt-12 flex flex-wrap gap-4 sm:gap-6">
            <div className="flex flex-wrap gap-3">
              <span className="rounded-full bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm">
                200 га. газона
              </span>
              <span className="rounded-full bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm">
                22 га. питомника
              </span>
              <span className="rounded-full bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm">
                5 000 м² теплиц
              </span>
            </div>
          </div>
          <div className="mt-14 flex flex-wrap gap-4">
            <Link href="/gazon" className="btn-accent">
              Газон в рулонах
            </Link>
            <Link
              href="/ozelenenie-b2c"
              className="btn-secondary border-white/30 bg-white/10 text-white hover:bg-white/20 hover:border-white/50"
            >
              Озеленение участка
            </Link>
            <Link
              href="/b2b"
              className="btn-secondary border-white/30 bg-white/10 text-white hover:bg-white/20 hover:border-white/50"
            >
              B2B проекты
            </Link>
            <Link
              href="/pitomnik"
              className="btn-secondary border-white/30 bg-white/10 text-white hover:bg-white/20 hover:border-white/50"
            >
              Питомник
            </Link>
            <Link
              href="/sadovye-centry"
              className="btn-secondary border-white/30 bg-white/10 text-white hover:bg-white/20 hover:border-white/50"
            >
              Садовые центры
            </Link>
            <Link
              href="/sluzhba-zaboty"
              className="btn-secondary border-white/30 bg-white/10 text-white hover:bg-white/20 hover:border-white/50"
            >
              Служба заботы
            </Link>
          </div>
        </div>
      </section>

      {/* Directions — карточки с фото */}
      <section className="py-section">
        <div className="container-narrow">
          <p className="section-label">Направления</p>
          <h2 className="mt-3 section-heading">Наши направления</h2>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {directions.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                className="group card flex flex-col overflow-hidden p-0"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream">
                  <img
                    src={asset(item.image)}
                    alt={item.alt}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-ink group-hover:text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-3 flex-1 text-ink-muted leading-relaxed">
                    {item.desc}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Подробнее
                    <svg className="h-4 w-4 transition group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust — карточки с переносами и выразительным дизайном */}
      <section className="bg-gradient-to-b from-cream/50 to-white py-section">
        <div className="container-narrow">
          <p className="section-label">Почему мы</p>
          <h2 className="mt-3 section-heading">Почему нам доверяют</h2>
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trustItems.map((text, i) => (
              <li
                key={i}
                className="group relative flex items-start gap-4 rounded-2xl border border-primary/5 bg-white px-6 py-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/15 hover:shadow-card-hover"
              >
                <span className="absolute left-0 top-6 h-12 w-1 rounded-r-full bg-gradient-to-b from-accent to-accent-dark opacity-60 transition-opacity group-hover:opacity-100" aria-hidden />
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-muted text-accent-dark font-bold shadow-sm">
                  {i + 1}
                </span>
                <span className="whitespace-pre-line text-ink-soft leading-relaxed">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Служба заботы — centered CTA с видео-фоном */}
      <section className="relative min-h-[50vh] overflow-hidden py-section">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          aria-hidden
        >
          <source src={asset("/sluzhba-zaboty.mp4")} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/20" aria-hidden />
        <div className="container-narrow relative z-10 flex min-h-[50vh] flex-col items-center justify-center text-center">
          <p className="section-label text-accent-light/90">Поддержка</p>
          <h2 className="mt-3 font-display text-display-xl font-bold text-white">
            Служба заботы
          </h2>
          <p className="mt-6 max-w-xl text-lg text-white/85">
            После покупки вы получаете систему напоминаний и экспертную поддержку.
          </p>
          <Link
            href="/sluzhba-zaboty"
            className="btn-accent mt-10"
          >
            Подключиться
          </Link>
        </div>
      </section>

      {/* Каталог — CTA с изображением */}
      <section className="overflow-hidden py-section">
        <div className="container-narrow">
          <Link
            href="/catalog"
            className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-soft transition-all duration-300 hover:shadow-card-hover sm:flex-row sm:items-center"
          >
            <div className="relative aspect-[4/3] w-full shrink-0 sm:aspect-[3/2] sm:w-1/2 lg:aspect-[16/10] lg:w-[55%]">
              <Image
                src={asset("/images/catalog-hero.png")}
                alt="Растения в каталоге — горшечные растения, каталог"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                sizes="(max-width: 640px) 100vw, 50vw"
                priority={false}
              />
            </div>
            <div className="flex flex-col justify-center px-8 py-10 text-center sm:w-1/2 sm:px-12 sm:py-14 sm:text-left lg:w-[45%]">
              <p className="section-label">Растения</p>
              <h2 className="mt-3 section-heading">Каталог растений</h2>
              <p className="mt-4 text-ink-muted leading-relaxed">
                Деревья, кустарники, многолетники. Ознакомьтесь с ассортиментом и уточните наличие.
              </p>
              <span className="btn-primary mt-8 inline-flex w-fit">
                Перейти в каталог
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Дисконтная система — в том же формате, что и каталог растений */}
      <section className="overflow-hidden py-section">
        <div className="container-narrow">
          <Link
            href="/sadovye-centry#card"
            className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-soft transition-all duration-300 hover:shadow-card-hover sm:flex-row sm:items-center"
          >
            <div className="relative aspect-[4/3] w-full shrink-0 sm:aspect-[3/2] sm:w-1/2 lg:aspect-[16/10] lg:w-[55%]">
              <Image
                src={asset("/images/client-card.png")}
                alt="Карта клиента — бонусы и скидки"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
            </div>
            <div className="flex flex-col justify-center px-8 py-10 text-center sm:w-1/2 sm:px-12 sm:py-14 sm:text-left lg:w-[45%]">
              <p className="section-label">Карта клиента</p>
              <h2 className="mt-3 section-heading">Дисконтная система</h2>
              <p className="mt-4 text-ink-muted leading-relaxed">
                Каждый покупатель получает цифровую карту: начальный бонус, накопительная система, закрытые предложения, персональные скидки. Карта действует бессрочно.
              </p>
              <span className="btn-primary mt-8 inline-flex w-fit">
                Получить карту
              </span>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
