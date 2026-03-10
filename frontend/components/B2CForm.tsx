"use client";

import { useState } from "react";
import { submitLead, getUtmParams } from "@/lib/api";
import type { LeadPayload } from "@/lib/api";

const AREA_OPTIONS = [
  { value: "do_5", label: "до 5 соток" },
  { value: "5_10", label: "5–10 соток" },
  { value: "10_20", label: "10–20 соток" },
  { value: "bolee_20", label: "более 20 соток" },
];

const STAGE_OPTIONS = [
  { value: "stroyka_zavershaetsya", label: "Строительство завершается" },
  { value: "gotovyy_uchastok", label: "Готовый участок" },
  { value: "uzhe_est_proekt", label: "Уже есть проект" },
  { value: "nuzhno_vse_s_nulya", label: "Нужно всё с нуля" },
];

const GROUND_OPTIONS = [
  { value: "ne_zavezen", label: "Не завезён" },
  { value: "zavezen_kontrol", label: "Завезён, нужен контроль" },
  { value: "podgotovlen", label: "Подготовлен" },
];

const START_OPTIONS = [
  { value: "v_blizhayshiy_mesyats", label: "В ближайший месяц" },
  { value: "v_etom_sezone", label: "В этом сезоне" },
  { value: "poka_izuchayu", label: "Пока изучаю" },
];

const areaToSotki = (v: string): number | undefined => {
  if (v === "do_5") return 4;
  if (v === "5_10") return 7.5;
  if (v === "10_20") return 15;
  if (v === "bolee_20") return 25;
  return undefined;
};

export function B2CForm() {
  const [step, setStep] = useState(1);
  const [area, setArea] = useState("");
  const [stage, setStage] = useState("");
  const [ground, setGround] = useState("");
  const [plannedStart, setPlannedStart] = useState("");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const utm = getUtmParams();
  const areaSotki = area ? areaToSotki(area) : undefined;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 5) {
      setStep((s) => s + 1);
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const payload: LeadPayload = {
        phone,
        name: name || undefined,
        page_tag: "ozelenenie-b2c",
        area_sotki: areaSotki,
        stage,
        ground_status: ground,
        planned_start: plannedStart,
        ...utm,
      };
      await submitLead(payload);
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка отправки");
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center text-green-800">
        <p className="text-lg font-medium">Заявка принята!</p>
        <p className="mt-2">Мы рассчитаем озеленение и свяжемся с вами в ближайшее время.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      <h3 className="font-display text-xl font-bold text-ink">Получите расчёт озеленения</h3>
      <p className="mt-1 text-sm text-ink-muted">Шаг {step} из 5</p>

      {step === 1 && (
        <div className="mt-6">
          <p className="font-medium text-gray-700">Площадь участка</p>
          <div className="mt-2 space-y-2">
            {AREA_OPTIONS.map(({ value, label }) => (
              <label key={value} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="area"
                  value={value}
                  checked={area === value}
                  onChange={() => setArea(value)}
                  className="border-primary/20 text-primary focus:ring-primary"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="mt-6">
          <p className="font-medium text-gray-700">Стадия</p>
          <div className="mt-2 space-y-2">
            {STAGE_OPTIONS.map(({ value, label }) => (
              <label key={value} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="stage"
                  value={value}
                  checked={stage === value}
                  onChange={() => setStage(value)}
                  className="text-primary focus:ring-primary"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="mt-6">
          <p className="font-medium text-gray-700">Грунт</p>
          <div className="mt-2 space-y-2">
            {GROUND_OPTIONS.map(({ value, label }) => (
              <label key={value} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="ground"
                  value={value}
                  checked={ground === value}
                  onChange={() => setGround(value)}
                  className="text-primary focus:ring-primary"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="mt-6">
          <p className="font-medium text-gray-700">Когда планируете начать?</p>
          <div className="mt-2 space-y-2">
            {START_OPTIONS.map(({ value, label }) => (
              <label key={value} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="planned_start"
                  value={value}
                  checked={plannedStart === value}
                  onChange={() => setPlannedStart(value)}
                  className="text-primary focus:ring-primary"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {step === 5 && (
        <div className="mt-6 space-y-4">
          <div>
            <label className="block font-medium text-gray-700">Телефон *</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2"
            />
          </div>
          <div>
            <label className="block font-medium text-gray-700">Имя</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2"
            />
          </div>
        </div>
      )}

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
      <div className="mt-6 flex gap-3">
        {step > 1 && (
          <button
            type="button"
            onClick={() => setStep((s) => s - 1)}
            className="btn-secondary"
          >
            Назад
          </button>
        )}
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? "Отправка…" : step === 5 ? "Получить расчёт" : "Далее"}
        </button>
      </div>
    </form>
  );
}
