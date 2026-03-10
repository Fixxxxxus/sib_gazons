"use client";

import { useState } from "react";
import { submitLead, getUtmParams } from "@/lib/api";
import type { LeadPayload } from "@/lib/api";

export function B2BLeadForm() {
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company_name, setCompanyName] = useState("");
  const [region, setRegion] = useState("");
  const [object_type, setObjectType] = useState("");
  const [volume, setVolume] = useState("");
  const [cooperation_format, setCooperationFormat] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const utm = getUtmParams();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const payload: LeadPayload = {
        phone,
        name: name || undefined,
        email: email || undefined,
        company_name: company_name || undefined,
        region: region || undefined,
        object_type: object_type || undefined,
        volume: volume ? parseFloat(volume.replace(",", ".")) : undefined,
        cooperation_format: cooperation_format || undefined,
        page_tag: "b2b",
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
        Заявка принята. Мы сформируем коммерческое предложение и свяжемся с вами.
      </div>
    );
  }

  const inputClass = "mt-1.5 w-full rounded-xl border border-primary/10 bg-cream/30 px-4 py-3 focus:border-primary focus:ring-2 focus:ring-primary/20";
  const labelClass = "block text-sm font-medium text-ink-soft";

  return (
    <form onSubmit={handleSubmit} className="mt-10 card space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Название компании</label>
          <input type="text" value={company_name} onChange={(e) => setCompanyName(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Регион</label>
          <input type="text" value={region} onChange={(e) => setRegion(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Тип объекта</label>
          <input type="text" value={object_type} onChange={(e) => setObjectType(e.target.value)} placeholder="ЖК, коммерция" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Площадь (м²)</label>
          <input type="text" value={volume} onChange={(e) => setVolume(e.target.value)} className={inputClass} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass}>Формат сотрудничества</label>
          <input type="text" value={cooperation_format} onChange={(e) => setCooperationFormat(e.target.value)} placeholder="Поставка газона, под ключ" className={inputClass} />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Контактное лицо</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Телефон *</label>
          <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass}>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
        </div>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button type="submit" disabled={loading} className="btn-primary w-full sm:w-auto">Получить расчёт</button>
    </form>
  );
}
