"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const API_BASE = typeof window !== "undefined" ? "/api-backend" : process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

type PlantFormat = { id: number; format_label: string; price_retail: string | null };
type Plant = {
  id: number;
  slug: string;
  name: string;
  description: string;
  image: string | null;
  formats: PlantFormat[];
};
type Category = { id: number; slug: string; name: string; order: number; plants: Plant[] };

export default function CatalogPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    fetch(`${API_BASE}/api/catalog/categories/`)
      .then((r) => r.json())
      .then((data) => setCategories(Array.isArray(data) ? data : []))
      .catch(() => setCategories([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter
    ? categories.map((c) => ({ ...c, plants: c.plants.filter((p) => p.name.toLowerCase().includes(filter.toLowerCase())) })).filter((c) => c.plants.length > 0)
    : categories;

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-hero py-section">
        <div className="absolute inset-0 bg-gradient-mesh opacity-90" aria-hidden />
        <div className="container-narrow relative z-10">
          <p className="section-label text-white/80">Каталог</p>
          <h1 className="mt-3 font-display text-display-2xl font-extrabold text-white">
            Каталог растений
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90">
            Хвойные, лиственные, кустарники, многолетники. Фото, форматы, розничные цены.
          </p>
        </div>
      </section>

      <section className="py-section">
        <div className="container-narrow">
          <div className="mb-10">
            <input
              type="search"
              placeholder="Поиск по названию..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full max-w-md rounded-xl border border-primary/10 bg-cream/50 px-5 py-3 focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
          {loading ? (
            <p className="text-ink-muted">Загрузка каталога…</p>
          ) : filtered.length === 0 ? (
            <p className="text-ink-muted">В каталоге пока нет позиций. Добавьте растения через админку бекенда.</p>
          ) : (
            <div className="space-y-16">
              {filtered.map((cat) => (
                <div key={cat.id}>
                  <h2 className="font-display text-2xl font-bold text-ink border-b border-primary/10 pb-3">
                    {cat.name}
                  </h2>
                  <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {cat.plants.map((plant) => (
                      <PlantCard key={plant.id} plant={plant} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function PlantCard({ plant }: { plant: Plant }) {
  const [showForm, setShowForm] = useState(false);
  const imageUrl = plant.image ? (plant.image.startsWith("http") ? plant.image : `/api-backend${plant.image}`) : null;

  return (
    <div className="card overflow-hidden p-0">
      {imageUrl && (
        <div className="aspect-[4/3] bg-cream">
          <img src={imageUrl} alt={plant.name} className="h-full w-full object-cover" />
        </div>
      )}
      <div className="p-6">
        <h3 className="font-display text-lg font-bold text-ink">{plant.name}</h3>
        {plant.description && <p className="mt-2 text-sm text-ink-muted line-clamp-2">{plant.description}</p>}
        {plant.formats.length > 0 && (
          <ul className="mt-4 space-y-1.5 text-sm text-ink-soft">
            {plant.formats.map((f) => (
              <li key={f.id}>
                {f.format_label}
                {f.price_retail != null && ` — ${Number(f.price_retail).toLocaleString("ru-RU")} ₽`}
              </li>
            ))}
          </ul>
        )}
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="mt-5 w-full rounded-xl border-2 border-primary/20 py-3 text-sm font-semibold text-primary transition hover:border-primary/40 hover:bg-primary-muted"
        >
          Уточнить наличие
        </button>
        {showForm && (
          <InquiryForm plantName={plant.name} plantSlug={plant.slug} onClose={() => setShowForm(false)} />
        )}
      </div>
    </div>
  );
}

function InquiryForm({ plantName, plantSlug, onClose }: { plantName: string; plantSlug: string; onClose: () => void }) {
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const API_BASE = typeof window !== "undefined" ? "/api-backend" : "http://localhost:8000";
      await fetch(`${API_BASE}/api/leads/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone,
          name: name || undefined,
          page_tag: "catalog",
          comment: `Уточнить наличие: ${plantName} (${plantSlug})`,
        }),
      });
      setSent(true);
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="mt-5 rounded-xl bg-green-50 p-4 text-sm text-green-800">
        Заявка отправлена. Мы свяжемся с вами.
        <button type="button" onClick={onClose} className="ml-2 font-medium underline">Закрыть</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5 space-y-3 rounded-xl border border-primary/10 bg-cream/50 p-4">
      <input type="tel" required placeholder="Телефон" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-xl border border-primary/10 bg-white px-4 py-2.5 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20" />
      <input type="text" placeholder="Имя" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-primary/10 bg-white px-4 py-2.5 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20" />
      <div className="flex gap-2">
        <button type="submit" disabled={loading} className="rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white">Отправить</button>
        <button type="button" onClick={onClose} className="text-sm text-ink-muted hover:text-ink">Отмена</button>
      </div>
    </form>
  );
}
