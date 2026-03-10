"use client";

import { useState } from "react";
import { calculateLawn } from "@/lib/api";

export function LawnCalculator() {
  const [volume, setVolume] = useState("");
  const [region, setRegion] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ total: number; price_per_sqm: number; volume_sqm: number } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = parseFloat(volume.replace(",", "."));
    if (!v || v <= 0) return;
    setLoading(true);
    setResult(null);
    try {
      const data = await calculateLawn(v, region || undefined);
      setResult({
        total: data.total ?? 0,
        price_per_sqm: data.price_per_sqm ?? 0,
        volume_sqm: data.volume_sqm ?? 0,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-5">
      <div>
        <label htmlFor="calc-volume" className="block text-sm font-medium text-ink-soft">
          Площадь (м²)
        </label>
        <input
          id="calc-volume"
          type="text"
          inputMode="decimal"
          required
          value={volume}
          onChange={(e) => setVolume(e.target.value)}
          placeholder="Например: 100"
          className="mt-1.5 w-full rounded-xl border border-primary/10 bg-cream/30 px-4 py-3 focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <div>
        <label htmlFor="calc-region" className="block text-sm font-medium text-ink-soft">
          Регион (для межрегиональной поставки)
        </label>
        <input
          id="calc-region"
          type="text"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          placeholder="Оставьте пустым для местной поставки"
          className="mt-1.5 w-full rounded-xl border border-primary/10 bg-cream/30 px-4 py-3 focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <button type="submit" disabled={loading} className="btn-primary w-full">
        {loading ? "Расчёт…" : "Рассчитать"}
      </button>
      {result && result.total > 0 && (
        <div className="rounded-xl bg-primary-muted p-5 text-primary">
          <p className="font-semibold">Ориентировочная стоимость</p>
          <p className="text-2xl font-bold">{result.total.toLocaleString("ru-RU")} ₽</p>
          <p className="text-sm opacity-90">за {result.volume_sqm} м² ({result.price_per_sqm.toLocaleString("ru-RU")} ₽/м²)</p>
        </div>
      )}
    </form>
  );
}
