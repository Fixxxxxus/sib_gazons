"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

const API_BASE = typeof window !== "undefined" ? "/api-backend" : process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

type ArticleDetail = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  video_url: string;
  infographic: string | null;
  topic: { slug: string; name: string } | null;
  related_section: { path: string; cta_label: string; name: string } | null;
  published_at: string | null;
};

export function ArticleClient() {
  const params = useParams();
  const slug = params?.slug as string;
  const [article, setArticle] = useState<ArticleDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    fetch(`${API_BASE}/api/expert/articles/${slug}/`)
      .then((r) => (r.ok ? r.json() : null))
      .then(setArticle)
      .catch(() => setArticle(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="container-narrow py-section text-ink-muted">Загрузка…</div>;
  if (!article) return <div className="container-narrow py-section text-ink-muted">Статья не найдена.</div>;

  return (
    <article className="py-section">
      <div className="container-narrow max-w-3xl">
        <h1 className="font-display text-display-lg font-bold text-ink">{article.title}</h1>
        {article.excerpt && <p className="mt-6 text-lg text-ink-muted leading-relaxed">{article.excerpt}</p>}
        <div className="article-content mt-10 text-ink-soft leading-relaxed [&_p]:mt-4 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mt-1" dangerouslySetInnerHTML={{ __html: article.content }} />
        {article.video_url && (
          <div className="mt-10 aspect-video overflow-hidden rounded-2xl bg-cream">
            <iframe
              title="Видео"
              src={article.video_url.replace("watch?v=", "embed/")}
              className="h-full w-full"
              allowFullScreen
            />
          </div>
        )}
        {article.infographic && (
          <figure className="mt-10">
            <img src={article.infographic} alt="Инфографика" className="w-full rounded-2xl border border-primary/10" />
          </figure>
        )}
        {article.related_section && (
          <div className="mt-14 rounded-2xl border border-primary/10 bg-primary-muted p-8">
            <p className="font-display text-lg font-bold text-ink">Полезные действия</p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link href={article.related_section.path} className="btn-primary">
                {article.related_section.cta_label || article.related_section.name}
              </Link>
              <Link href="/sluzhba-zaboty" className="btn-secondary">
                Подключиться к службе заботы
              </Link>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
