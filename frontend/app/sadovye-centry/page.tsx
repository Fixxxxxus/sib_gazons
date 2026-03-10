"use client";

import { useState } from "react";
import { requestClientCard, getUtmParams } from "@/lib/api";
import { LeadForm } from "@/components/LeadForm";

export default function SadovyeCentryPage() {
  const [cardSent, setCardSent] = useState(false);
  const [cardError, setCardError] = useState<string | null>(null);
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRequestCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setCardError(null);
    setLoading(true);
    try {
      const utm = getUtmParams();
      await requestClientCard({
        phone: phone.trim(),
        name: name.trim() || undefined,
        page_tag: "sadovye-centry",
        ...utm,
      });
      setCardSent(true);
      setPhone("");
      setName("");
    } catch (err) {
      setCardError(err instanceof Error ? err.message : "Ошибка");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-hero py-section">
        <div className="absolute inset-0 bg-gradient-mesh opacity-90" aria-hidden />
        <div className="container-narrow relative z-10">
          <p className="section-label text-white/80">Садовые центры</p>
          <h1 className="mt-3 font-display text-display-2xl font-extrabold text-white">
            Современные садовые центры от производителя
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90">
            Ассортимент, новинки, цифровая карта клиента.
          </p>
        </div>
      </section>

      <section className="py-section">
        <div className="container-narrow">
          <p className="section-label">Ассортимент</p>
          <h2 className="mt-3 section-heading">Ассортимент и новинки</h2>
          <p className="mt-6 max-w-2xl text-lg text-ink-muted leading-relaxed">
            Широкий выбор растений из собственного питомника и теплиц. Регулярные поступления и сезонные новинки.
          </p>
        </div>
      </section>

      <section id="card" className="bg-white py-section">
        <div className="container-narrow">
          <p className="section-label">Карта клиента</p>
          <h2 className="mt-3 section-heading">Дисконтная система</h2>
          <p className="mt-6 max-w-xl text-ink-muted leading-relaxed">
            Каждый покупатель получает цифровую карту: начальный бонус, накопительная система, закрытые предложения, персональные скидки. Карта действует бессрочно.
          </p>
          {!cardSent ? (
            <form onSubmit={handleRequestCard} className="mt-10 max-w-md card space-y-5">
              <div>
                <label className="block text-sm font-medium text-ink-soft">Телефон *</label>
                <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1.5 w-full rounded-xl border border-primary/10 bg-cream/30 px-4 py-3 focus:border-primary focus:ring-2 focus:ring-primary/20" />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-soft">Имя</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5 w-full rounded-xl border border-primary/10 bg-cream/30 px-4 py-3 focus:border-primary focus:ring-2 focus:ring-primary/20" />
              </div>
              {cardError && <p className="text-sm text-red-600">{cardError}</p>}
              <button type="submit" disabled={loading} className="btn-primary w-full">Получить карту</button>
            </form>
          ) : (
            <div className="mt-10 max-w-md rounded-2xl border border-green-200 bg-green-50 p-8 text-green-800">
              Заявка принята! Цифровая карта будет оформлена. Мы свяжемся с вами.
            </div>
          )}
        </div>
      </section>

      <section className="py-section">
        <div className="container-narrow">
          <p className="section-label">Поддержка</p>
          <h2 className="mt-3 section-heading">Служба заботы</h2>
          <p className="mt-6 text-ink-muted leading-relaxed">
            После покупки — напоминания, инструкции и экспертная поддержка.
          </p>
          <a href="/sluzhba-zaboty" className="btn-secondary mt-6 inline-block">
            Подключиться
          </a>
        </div>
      </section>

      <section className="bg-cream-dark py-section">
        <div className="container-narrow">
          <p className="section-label">Контакты</p>
          <h2 className="mt-3 section-heading">Адреса</h2>
          <p className="mt-6 text-ink-muted">
            Уточняйте адреса садовых центров по телефону или в разделе контактов.
          </p>
          <div className="mt-10 max-w-xl">
            <LeadForm pageTag="sadovye-centry" title="Напишите нам" buttonLabel="Отправить" />
          </div>
        </div>
      </section>
    </div>
  );
}
