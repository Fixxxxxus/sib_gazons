import Link from "next/link";
import { B2BLeadForm } from "@/components/B2BLeadForm";

export default function B2BPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-hero py-section">
        <div className="absolute inset-0 bg-gradient-mesh opacity-90" aria-hidden />
        <div className="container-narrow relative z-10">
          <p className="section-label text-white/80">B2B</p>
          <h1 className="mt-3 font-display text-display-2xl font-extrabold text-white">
            Комплексное моментальное озеленение объектов
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90">
            Поставка хвойных и лиственных деревьев с формированной кроной и комом. Контейнерные кустарники и цветы, садим даже летом.
          </p>
          <p className="mt-4 text-white/85">
            200 гектаров газона — отгрузка до 8000 м² в день. 22 гектара питомника, более 60 000 деревьев. Теплицы 5 000 м² с компьютерным управлением.
          </p>
          <p className="mt-4 text-white/90">
            Работаем с девелоперами, управляющими компаниями, коммерческой недвижимостью и ландшафтными подрядчиками Сибири и соседних регионов.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#form" className="btn-accent">
              Запросить коммерческое предложение
            </a>
            <a href="#form" className="btn-secondary border-white/30 bg-white/10 text-white hover:bg-white/20">
              Получить прайс и остатки
            </a>
          </div>
        </div>
      </section>

      <section className="py-section">
        <div className="container-narrow">
          <p className="section-label">Сотрудничество</p>
          <h2 className="mt-3 section-heading">Форматы сотрудничества</h2>
          <ul className="mt-10 space-y-4 text-ink-muted">
            <li className="flex gap-3 rounded-2xl border border-primary/5 bg-cream/50 px-6 py-4">Поставка рулонного газона, посевной газон + рулонный в видовых зонах</li>
            <li className="flex gap-3 rounded-2xl border border-primary/5 bg-cream/50 px-6 py-4">Контрактные поставки деревьев и кустарников. Цветочное оформление</li>
            <li className="flex gap-3 rounded-2xl border border-primary/5 bg-cream/50 px-6 py-4">Реализация под ключ. Частичная реализация. Гибкий подход</li>
            <li className="flex gap-3 rounded-2xl border border-primary/5 bg-cream/50 px-6 py-4">Партнёрство с ландшафтными компаниями. Агентские договора</li>
            <li className="flex gap-3 rounded-2xl border border-primary/5 bg-cream/50 px-6 py-4">Технологическое сопровождение: регламент ухода, консультации, диагностика, экспертные выезды</li>
          </ul>
          <Link href="#form" className="btn-secondary mt-8 inline-block">
            Запросить регламент ухода
          </Link>
        </div>
      </section>

      <section className="bg-white py-section">
        <div className="container-narrow">
          <p className="section-label">Условия</p>
          <h2 className="mt-3 section-heading">Коммерческие условия</h2>
          <p className="mt-6 text-ink-muted leading-relaxed">
            Работа по договору, безналичная форма оплаты, предоплата на продукцию. Индивидуальные условия для постоянных партнёров. КП формируется после получения параметров объекта.
          </p>
        </div>
      </section>

      <section id="form" className="bg-cream-dark py-section">
        <div className="container-narrow">
          <p className="section-label">Заявка</p>
          <h2 className="mt-3 section-heading">Запрос коммерческого предложения</h2>
          <B2BLeadForm />
        </div>
      </section>
    </div>
  );
}
