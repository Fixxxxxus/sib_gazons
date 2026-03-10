import Link from "next/link";
import { LeadForm } from "@/components/LeadForm";

export default function PitomnikPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-hero py-section">
        <div className="absolute inset-0 bg-gradient-mesh opacity-90" aria-hidden />
        <div className="container-narrow relative z-10">
          <p className="section-label text-white/80">Питомник и теплицы</p>
          <h1 className="mt-3 font-display text-display-2xl font-extrabold text-white">
            Собственное выращивание растений
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90">
            22 гектара — хвойные и лиственные из грунта и контейнерные кустарники. Современный тепличный комплекс 5 000 м², 1000+ сортов цветов.
          </p>
          <div className="mt-10">
            <Link href="/catalog" className="btn-accent">
              Смотреть ассортимент в каталоге
            </Link>
          </div>
        </div>
      </section>

      <section className="py-section">
        <div className="container-narrow">
          <p className="section-label">Питомник</p>
          <h2 className="mt-3 section-heading">Питомник деревьев и кустарников</h2>
          <p className="mt-6 max-w-2xl text-lg text-ink-muted leading-relaxed">
            Хвойные, лиственные деревья и кустарники большого размера в открытом грунте. Компьютерная система полива и подкормок, топиарное формирование кроны, подготовка к пересадке (ком в мешковине и сетке). Контейнерное производство от С2 до С25.
          </p>
        </div>
      </section>

      <section className="bg-white py-section">
        <div className="container-narrow">
          <p className="section-label">Теплицы</p>
          <h2 className="mt-3 section-heading">Тепличный комбинат</h2>
          <p className="mt-6 max-w-2xl text-lg text-ink-muted leading-relaxed">
            Цветочная продукция с компьютерным управлением температурой, контролем влажности, сбалансированным питанием. Ежегодное обновление ассортимента (до 30%). Контроль качества каждой партии.
          </p>
        </div>
      </section>

      <section className="py-section">
        <div className="container-narrow">
          <p className="section-label">Покупка</p>
          <h2 className="mt-3 section-heading">Форматы покупки</h2>
          <ul className="mt-10 space-y-4 text-ink-muted">
            <li className="flex gap-3 rounded-2xl border border-primary/5 bg-cream/50 px-6 py-4">Приехать в садовый центр и выбрать растения лично</li>
            <li className="flex gap-3 rounded-2xl border border-primary/5 bg-cream/50 px-6 py-4">Выбрать позиции в каталоге и уточнить наличие</li>
            <li className="flex gap-3 rounded-2xl border border-primary/5 bg-cream/50 px-6 py-4">Запросить прайс и сформировать заказ для объекта</li>
          </ul>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/catalog" className="btn-primary">
              Перейти в каталог растений
            </Link>
            <a href="#form" className="btn-secondary">
              Запросить прайс
            </a>
          </div>
        </div>
      </section>

      <section id="form" className="bg-cream-dark py-section">
        <div className="container-narrow">
          <LeadForm pageTag="pitomnik" title="Запросить прайс или уточнить наличие" buttonLabel="Отправить" />
        </div>
      </section>
    </div>
  );
}
