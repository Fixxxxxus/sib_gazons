"use client";

import { useState } from "react";
import Link from "next/link";
import { LeadForm } from "@/components/LeadForm";
import { LawnCalculator } from "@/components/LawnCalculator";
import { submitLead, calculateLawn, getUtmParams } from "@/lib/api";

export default function GazonPage() {
  const [showInterregional, setShowInterregional] = useState(false);

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-hero py-section">
        <div className="absolute inset-0 bg-gradient-mesh opacity-90" aria-hidden />
        <div className="container-narrow relative z-10">
          <p className="section-label text-white/80">Рулонный газон</p>
          <h1 className="mt-3 font-display text-display-2xl font-extrabold text-white">
            Рулонный газон собственного производства
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90">
            200 гектаров выращивания. Отгрузка до 8 000 м² в день.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#calculator" className="btn-accent">
              Рассчитать стоимость
            </a>
            <a href="#availability" className="btn-secondary border-white/30 bg-white/10 text-white hover:bg-white/20">
              Уточнить наличие
            </a>
          </div>
        </div>
      </section>

      <section className="py-section">
        <div className="container-narrow">
          <p className="section-label">Системный подход</p>
          <h2 className="mt-3 section-heading">Газон как система</h2>
          <p className="mt-6 max-w-2xl text-lg text-ink-muted leading-relaxed">
            Мы продаём не просто рулон, а: подготовку основания, контроль грунта, правильные уклоны, дренаж, систему ухода.
          </p>
        </div>
      </section>

      <section id="calculator" className="bg-white py-section">
        <div className="container-narrow">
          <p className="section-label">Калькулятор</p>
          <h2 className="mt-3 section-heading">Рассчитать стоимость</h2>
          <div className="mt-12 max-w-md">
            <LawnCalculator />
          </div>
        </div>
      </section>

      <section className="py-section">
        <div className="container-narrow">
          <p className="section-label">Доставка</p>
          <h2 className="mt-3 section-heading">Форматы поставки</h2>
          <ul className="mt-8 space-y-4 text-ink-muted">
            <li className="flex items-center gap-3 rounded-2xl border border-primary/5 bg-cream/50 px-6 py-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-muted text-accent-dark font-semibold">1</span>
              Самовывоз с питомника
            </li>
            <li className="flex items-center gap-3 rounded-2xl border border-primary/5 bg-cream/50 px-6 py-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-muted text-accent-dark font-semibold">2</span>
              Отгрузка частным клиентам
            </li>
            <li className="flex items-center gap-3 rounded-2xl border border-primary/5 bg-cream/50 px-6 py-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-muted text-accent-dark font-semibold">3</span>
              Межрегиональная поставка фурами 800 м². Возможны сборные поставки
            </li>
          </ul>
          <button
            type="button"
            onClick={() => setShowInterregional((v) => !v)}
            className="btn-secondary mt-8"
          >
            {showInterregional ? "Скрыть форму" : "Межрегиональная поставка"}
          </button>
          {showInterregional && (
            <div className="mt-8">
              <InterregionalForm />
            </div>
          )}
        </div>
      </section>

      <section id="availability" className="bg-cream-dark py-section">
        <div className="container-narrow">
          <p className="section-label">Заявка</p>
          <h2 className="mt-3 section-heading">Уточнить наличие</h2>
          <div className="mt-12 max-w-xl">
            <LeadForm
              pageTag="gazon"
              title="Оставьте контакты — мы перезвоним"
              buttonLabel="Отправить"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function InterregionalForm() {
  const [volume, setVolume] = useState("");
  const [region, setRegion] = useState("");
  const [phone, setPhone] = useState("");
  const [result, setResult] = useState<{ total?: number; price_per_sqm?: number } | null>(null);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = parseFloat(volume.replace(",", "."));
    if (!v || v <= 0) return;
    setLoading(true);
    try {
      const data = await calculateLawn(v, region || undefined);
      setResult({ total: data.total, price_per_sqm: data.price_per_sqm });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    const utm = getUtmParams();
    setLoading(true);
    try {
      await submitLead({
        phone,
        page_tag: "gazon",
        volume: parseFloat(volume.replace(",", ".")) || undefined,
        region: region || undefined,
        ...utm,
      });
      setSent(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <form onSubmit={handleCalculate} className="card">
        <h3 className="font-display text-lg font-bold text-ink">Укажите объём и регион</h3>
        <div className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-ink-soft">Объём (м²)</label>
            <input
              type="text"
              inputMode="decimal"
              value={volume}
              onChange={(e) => setVolume(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-primary/10 bg-cream/30 px-4 py-3 focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink-soft">Регион</label>
            <input
              type="text"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              placeholder="Например: Томск"
              className="mt-1.5 w-full rounded-xl border border-primary/10 bg-cream/30 px-4 py-3 focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Расчёт…" : "Рассчитать стоимость"}
          </button>
        </div>
        {result && result.total && (
          <p className="mt-6 rounded-xl bg-primary-muted px-4 py-3 text-lg font-semibold text-primary">
            Ориентировочно: {result.total.toLocaleString("ru")} ₽ ({result.price_per_sqm?.toLocaleString("ru")} ₽/м²)
          </p>
        )}
      </form>
      {result && !sent && (
        <form onSubmit={handleSubmitLead} className="card">
          <h3 className="font-display text-lg font-bold text-ink">Получить расчёт на почту / звонок</h3>
          <div className="mt-6">
            <label className="block text-sm font-medium text-ink-soft">Телефон *</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-primary/10 bg-cream/30 px-4 py-3 focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <button type="submit" disabled={loading} className="btn-primary mt-6 w-full">
            Отправить заявку
          </button>
        </form>
      )}
      {sent && (
        <div className="card rounded-2xl border-green-200 bg-green-50 text-green-800">
          Заявка отправлена. Мы свяжемся с вами.
        </div>
      )}
    </div>
  );
}
