"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const API_BASE = typeof window !== "undefined" ? "/api-backend" : process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

type Article = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  topic: { slug: string; name: string } | null;
  related_section: { path: string; cta_label: string; name: string } | null;
  published_at: string | null;
};

export default function ExpertArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [topic, setTopic] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
    const t = params?.get("topic") || "";
    setTopic(t);
    const url = t ? `${API_BASE}/api/expert/articles/?topic__slug=${t}` : `${API_BASE}/api/expert/articles/`;
    fetch(url)
      .then((r) => r.json())
      .then((data) => {
        setArticles(Array.isArray(data) ? data : data.results || []);
      })
      .catch(() => setArticles([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="py-section">
      <div className="container-narrow">
        <p className="section-label">Статьи</p>
        <h1 className="mt-3 section-heading">База знаний</h1>
        {loading ? (
          <p className="mt-8 text-ink-muted">Загрузка…</p>
        ) : articles.length === 0 ? (
          <p className="mt-8 text-ink-muted">Статей пока нет. Добавьте их через админ-панель бекенда.</p>
        ) : (
          <ul className="mt-12 space-y-6">
            {articles.map((a) => (
              <li key={a.id} className="card">
                <Link href={`/expert/articles/${a.slug}`} className="font-display text-lg font-bold text-primary hover:underline">
                  {a.title}
                </Link>
                {a.excerpt && <p className="mt-3 text-ink-muted leading-relaxed">{a.excerpt}</p>}
                {a.topic && <span className="mt-3 inline-block text-sm text-accent-dark font-medium">{a.topic.name}</span>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
