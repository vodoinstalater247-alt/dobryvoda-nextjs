import archivedImages from "./blog-media.json";
import { publicSupabase } from "@/lib/supabase";

export type BlogArticle = {
  id: number; title: string; slug: string; excerpt: string | null; content_html: string;
  cover_image_url: string | null; seo_title: string | null; seo_description: string | null; published_at: string | null;
};
const fields = "id,title,slug,excerpt,content_html,cover_image_url,seo_title,seo_description,published_at";
export const BLOG_PAGE_SIZE = 12;
export const BLOG_FALLBACK_IMAGES = [
  "/images/work-1.jpg",
  "/images/work-2.jpg",
  "/images/work-3.jpg",
  "/images/work-4.jpg",
  "/images/work-5.jpg",
  "/images/work-6.jpg",
];

const localMedia = new Map<string, string>(Object.entries(archivedImages));

export function articleForDisplay(article: BlogArticle): BlogArticle {
  const cover = article.cover_image_url;
  const html = article.content_html
    .replace(/https:\/\/getautoseo\.com\/storage\/[^"'<>\s]+/g, url => localMedia.get(url) ?? url)
    .replace(/<a\b[^>]*href=["']https:\/\/www\.qualityplumbing\.cc\/blog\/the-plumbers-role-in-a-kitchen-remodel\/["'][^>]*>[\s\S]*?<\/a>/gi,
      '<a href="/sluzby/montaz-drezu">montáži drezu a príprave prípojok</a>');
  return {
    ...article,
    content_html: html,
    cover_image_url: cover ? localMedia.get(cover) ?? cover : null,
  };
}

export async function publishedArticles() {
  const { data, error } = await publicSupabase().from("blog_articles").select("slug,published_at")
    .eq("status", "published").not("published_at", "is", null)
    .lte("published_at", new Date().toISOString()).order("published_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Pick<BlogArticle, "slug" | "published_at">[];
}

export async function publishedArticlesPage(page: number, pageSize = BLOG_PAGE_SIZE) {
  const safePage = Math.max(1, Math.floor(page));
  const now = new Date().toISOString();
  const from = (safePage - 1) * pageSize;
  const to = from + pageSize - 1;
  const db = publicSupabase();
  const { count, error: countError } = await db.from("blog_articles")
    .select("id", { count: "exact", head: true })
    .eq("status", "published").not("published_at", "is", null)
    .lte("published_at", now);
  if (countError) throw countError;
  if (from >= (count ?? 0)) return { articles: [], total: count ?? 0 };
  const { data, error } = await db.from("blog_articles")
    .select(fields)
    .eq("status", "published").not("published_at", "is", null)
    .lte("published_at", now).order("published_at", { ascending: false }).order("id", { ascending: false }).range(from, to);
  if (error) throw error;
  return { articles: ((data ?? []) as BlogArticle[]).map(articleForDisplay), total: count ?? 0 };
}

export async function publishedArticle(slug: string) {
  const { data, error } = await publicSupabase().from("blog_articles").select(fields)
    .eq("slug", slug).eq("status", "published").not("published_at", "is", null)
    .lte("published_at", new Date().toISOString()).maybeSingle();
  if (error) throw error;
  return data ? articleForDisplay(data as BlogArticle) : null;
}
