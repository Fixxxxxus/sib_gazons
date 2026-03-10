"use client";

import { useState } from "react";
import { submitLead, getUtmParams, type LeadPayload } from "@/lib/api";

type Props = {
  pageTag: string;
  title?: string;
  buttonLabel?: string;
  children?: React.ReactNode;
  /** Дополнительные поля (скрытые или видимые) — объединяются с payload при отправке */
  defaultPayload?: Partial<LeadPayload>;
  onSuccess?: () => void;
};

export function LeadForm({
  pageTag,
  title = "Оставить заявку",
  buttonLabel = "Отправить",
  children,
  defaultPayload = {},
  onSuccess,
}: Props) {
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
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
        comment: comment || undefined,
        page_tag: pageTag,
        ...utm,
        ...defaultPayload,
      };
      await submitLead(payload);
      setSent(true);
      setPhone("");
      setName("");
      setEmail("");
      setComment("");
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка отправки");
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center text-green-800">
        Заявка принята. Мы свяжемся с вами в ближайшее время.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-5">
      {title && <h3 className="font-display text-xl font-bold text-ink">{title}</h3>}
      {children}
      <div>
        <label htmlFor="lead-phone" className="block text-sm font-medium text-ink-soft">
          Телефон *
        </label>
        <input
          id="lead-phone"
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-primary/10 bg-cream/30 px-4 py-3 focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <div>
        <label htmlFor="lead-name" className="block text-sm font-medium text-ink-soft">
          Имя
        </label>
        <input
          id="lead-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-primary/10 bg-cream/30 px-4 py-3 focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <div>
        <label htmlFor="lead-email" className="block text-sm font-medium text-ink-soft">
          Email
        </label>
        <input
          id="lead-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-primary/10 bg-cream/30 px-4 py-3 focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <div>
        <label htmlFor="lead-comment" className="block text-sm font-medium text-ink-soft">
          Комментарий
        </label>
        <textarea
          id="lead-comment"
          rows={2}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-primary/10 bg-cream/30 px-4 py-3 focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button type="submit" disabled={loading} className="btn-primary w-full">
        {loading ? "Отправка…" : buttonLabel}
      </button>
    </form>
  );
}
