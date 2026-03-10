import { B2CForm } from "@/components/B2CForm";
import Link from "next/link";

export default function OzelenenieB2CPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-hero py-section">
        <div className="absolute inset-0 bg-gradient-mesh opacity-90" aria-hidden />
        <div className="container-narrow relative z-10">
          <p className="section-label text-white/80">Озеленение участков</p>
          <h1 className="mt-3 font-display text-display-2xl font-extrabold text-white">
            Превращаем участок в сад за 10 дней
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90">
            Подключаемся на стадии окончания строительства или берём готовый участок в работу.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#form" className="btn-accent">
              Рассчитать озеленение
            </a>
            <a href="#form" className="btn-secondary border-white/30 bg-white/10 text-white hover:bg-white/20">
              Получить план участка
            </a>
          </div>
        </div>
      </section>

      <section className="py-section">
        <div className="container-narrow">
          <p className="section-label">Сроки</p>
          <h2 className="mt-3 section-heading">Когда к нам обращаться</h2>
          <p className="mt-6 max-w-2xl text-lg text-ink-muted leading-relaxed">
            Лучше всего — на стадии завершения строительства. Мы поможем: сделать мини-проект (зонирование, посадочный план, 3D визуализация), избежать ошибок, которые невозможно исправить на стадии посадок и настила газона.
          </p>
        </div>
      </section>

      <section className="bg-white py-section">
        <div className="container-narrow">
          <p className="section-label">Форматы</p>
          <h2 className="mt-3 section-heading">Форматы работы</h2>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            <div className="card">
              <h3 className="font-display text-xl font-bold text-primary">Полная реализация</h3>
              <p className="mt-4 text-ink-muted leading-relaxed">Проект, подготовка, планировка, посадки, укладка рулона.</p>
            </div>
            <div className="card">
              <h3 className="font-display text-xl font-bold text-primary">Под нашим контролем</h3>
              <p className="mt-4 text-ink-muted leading-relaxed">Вы выполняете черновые работы, мы делаем вертикальную планировку, садим растения, укладываем газон.</p>
            </div>
            <div className="card">
              <h3 className="font-display text-xl font-bold text-primary">Делаете сами</h3>
              <p className="mt-4 text-ink-muted leading-relaxed">Мы разрабатываем план, поставляем газон и растения, даём инструкции, сопровождаем.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-section">
        <div className="container-narrow">
          <p className="section-label">Производство</p>
          <h2 className="mt-3 section-heading">Почему результат получается быстрым</h2>
          <p className="mt-6 max-w-2xl text-lg text-ink-muted leading-relaxed">
            Мы — производители: собственный рулонный газон, технологичный питомник, тепличный комбинат, проверенные грунты, опытные бригады. Без посредников.
          </p>
        </div>
      </section>

      <section id="form" className="bg-cream-dark py-section">
        <div className="container-narrow">
          <p className="section-label">Заявка</p>
          <h2 className="mt-3 section-heading">Получите расчёт озеленения</h2>
          <div className="mt-14 max-w-xl">
            <B2CForm />
          </div>
        </div>
      </section>

      <section className="py-section">
        <div className="container-narrow text-center">
          <p className="text-lg text-ink-soft">Сад можно сделать один раз — и правильно.</p>
          <Link href="#form" className="btn-primary mt-6 inline-block">
            Оставить заявку
          </Link>
        </div>
      </section>
    </div>
  );
}
