import Link from "next/link";
import { LeadForm } from "@/components/LeadForm";

export default function SluzhbaZabotyPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-hero py-section">
        <div className="absolute inset-0 bg-gradient-mesh opacity-90" aria-hidden />
        <div className="container-narrow relative z-10">
          <p className="section-label text-white/80">Клуб</p>
          <h1 className="mt-3 font-display text-display-2xl font-extrabold text-white">
            Клуб «Сибирские газоны»
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90">
            Мы не просто продаём растения — мы сопровождаем их. Система напоминаний, инструкций и экспертной поддержки для наших клиентов.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#connect" className="btn-accent">
              Подключиться
            </a>
            <a href="#how" className="btn-secondary border-white/30 bg-white/10 text-white hover:bg-white/20">
              Узнать условия
            </a>
          </div>
        </div>
      </section>

      <section id="how" className="py-section">
        <div className="container-narrow">
          <p className="section-label">Зачем</p>
          <h2 className="mt-3 section-heading">Зачем нужна система заботы</h2>
          <p className="mt-6 max-w-2xl text-lg text-ink-muted leading-relaxed">
            Сибирский климат требует точного соблюдения сроков: весенние подкормки, обработка от вредителей, формировочная обрезка, уход в течение сезона, подготовка к зиме. Пропущенный срок может стоить декоративности на годы.
          </p>
        </div>
      </section>

      <section className="bg-white py-section">
        <div className="container-narrow">
          <p className="section-label">Бесплатно</p>
          <h2 className="mt-3 section-heading">Базовое сопровождение</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {["Календарь сезонных работ", "Напоминания через CRM", "Короткие видеоинструкции", "Схемы и рекомендации, подбор препаратов"].map((text, i) => (
              <li key={i} className="flex gap-3 rounded-2xl border border-primary/5 bg-cream/50 px-6 py-4">
                <span className="text-accent-dark font-semibold">✓</span>
                <span className="text-ink-muted">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-section">
        <div className="container-narrow">
          <p className="section-label">Экспертиза</p>
          <h2 className="mt-3 section-heading">Расширенная экспертная помощь</h2>
          <p className="mt-6 max-w-2xl text-ink-muted leading-relaxed">
            Выезд специалиста по защите растений, отбор образцов, лабораторная диагностика, письменное заключение. Услуга платная. Привлекаем профильных специалистов с высокой квалификацией.
          </p>
        </div>
      </section>

      <section className="bg-cream-dark py-section">
        <div className="container-narrow">
          <p className="section-label">Аудитория</p>
          <h2 className="mt-3 section-heading">Для кого подходит</h2>
          <ul className="mt-8 space-y-3 text-ink-muted">
            <li className="flex gap-3">• Владельцы загородных домов и дач</li>
            <li className="flex gap-3">• Ландшафтные компании</li>
            <li className="flex gap-3">• Управляющие организации</li>
          </ul>
        </div>
      </section>

      <section className="py-section">
        <div className="container-narrow">
          <p className="section-label">Как это работает</p>
          <h2 className="mt-3 section-heading">Шаги</h2>
          <ol className="mt-10 space-y-4">
            {["Вы покупаете растения или газон", "Получаете цифровую карту", "Подключаетесь к системе", "Получаете напоминания и инструкции", "При необходимости — обращаетесь за экспертной помощью"].map((text, i) => (
              <li key={i} className="flex gap-4 rounded-2xl border border-primary/5 bg-white px-6 py-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-muted font-semibold text-accent-dark">{i + 1}</span>
                <span className="text-ink-soft">{text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="connect" className="relative overflow-hidden bg-primary py-section">
        <div className="absolute inset-0 bg-gradient-mesh opacity-50" aria-hidden />
        <div className="container-narrow relative z-10">
          <p className="section-label text-accent-light/90">Подключение</p>
          <h2 className="mt-3 font-display text-display-xl font-bold text-white">
            Подключиться к клубу
          </h2>
          <p className="mt-6 max-w-xl text-white/85">
            Сад — это долгосрочный проект. Мы помогаем сохранить его результат.
          </p>
          <div className="mt-12 max-w-xl">
            <LeadForm pageTag="sluzhba-zaboty" title="Оставьте заявку" buttonLabel="Подключиться к клубу" />
          </div>
        </div>
      </section>
    </div>
  );
}
