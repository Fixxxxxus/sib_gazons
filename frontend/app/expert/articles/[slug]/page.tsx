import { ArticleClient } from "./ArticleClient";

export function generateStaticParams() {
  return [{ slug: "_" }];
}

export default function ArticlePage() {
  return <ArticleClient />;
}
