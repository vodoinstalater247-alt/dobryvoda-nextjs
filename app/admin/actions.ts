"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import sanitizeHtml from "sanitize-html";
import { requireAdmin } from "@/lib/admin";
import { adminSupabase } from "@/lib/supabase";

import sharp from "sharp";

const slugify = (text: string) => text.normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 90).replace(/^-+|-+$/g, "");

// A date means 08:00 in Bratislava, also after the clock changes in March and October.
function publicationTime(day: string) {
  if (!day) return new Date();
  const probe = new Date(day + "T08:00:00Z");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !Number.isFinite(probe.getTime()) || probe.toISOString().slice(0,10) !== day) return null;
  const hour = Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Bratislava", hour: "2-digit", hourCycle: "h23" }).format(probe));
  return new Date(probe.getTime() - (hour - 8) * 3600000);
}

export async function saveArticle(form: FormData): Promise<string> {
  await requireAdmin();
  const field = (key: string) => String(form.get(key) || "").trim();
  const title = field("title");
  const content = sanitizeHtml(field("content"));
  const at = publicationTime(field("day"));
  if (!title || title.length > 240 || !content.replace(/<[^>]+>/g, "").trim()) return "Skontrolujte nadpis a obsah.";
  if (!at || (field("day") && at.getTime() <= Date.now())) return "Vyberte budúci termín alebo nechajte dátum prázdny.";
  const slug = slugify(title);
  if (!slug) return "Upravte nadpis článku.";
  const db = adminSupabase();
  const { data: existing, error: lookupError } = await db.from("blog_articles").select("slug")
    .or("slug.eq." + slug + ",source_id.eq." + slug).limit(1);
  if (lookupError) return "Nepodarilo sa overiť články. Skúste to znova.";
  if (existing?.length) return "Článok s touto adresou už existuje.";
  const cover = form.get("cover");
  const bucket = "blog-covers";
  let path = "";
  let url: string | null = null;
  if (cover instanceof File && cover.size) {
    if (cover.size > 900000) return "Fotografia môže mať najviac 900 kB.";
    let bytes: Buffer;
    try {
      const photo = sharp(Buffer.from(await cover.arrayBuffer()), { limitInputPixels: 40000000 });
      const { format } = await photo.metadata();
      if (!format || !["jpeg","png","webp"].includes(format)) return "Použite JPEG, PNG alebo WebP.";
      bytes = await photo.rotate().resize(1280,720,{fit:"contain",background:"#edf4f8"}).webp({quality:86}).toBuffer();
    } catch { return "Fotografiu sa nepodarilo spracovať."; }
    const { data: info } = await db.storage.getBucket(bucket);
    if (!info) {
      const { error } = await db.storage.createBucket(bucket,{ public:true, allowedMimeTypes:["image/webp"], fileSizeLimit:2000000 });
      if (error) return "Úložisko fotografií nie je dostupné. Článok nebol uložený.";
    } else if (!info.public) return "Úložisko obálok nie je verejné. Článok nebol uložený.";
    path = crypto.randomUUID()+".webp";
    const store = db.storage.from(bucket);
    const { error } = await store.upload(path, bytes, { contentType:"image/webp", upsert:false });
    if (error) return "Nahrávanie fotografie zlyhalo. Článok nebol uložený.";
    url = store.getPublicUrl(path).data.publicUrl;
  }
  const { error } = await db.from("blog_articles").insert({
    title, slug, content_html: content, excerpt: field("excerpt") || null,
    seo_title: field("seo_title") || null, seo_description: field("seo_description") || null,
    cover_image_url: url, source: "manual", source_id: slug, status:"published", published_at: at.toISOString()
  });
  if (error) {
    if (path) await db.storage.from(bucket).remove([path]);
    return "Článok sa nepodarilo uložiť. Skontrolujte, či už neexistuje.";
  }
  revalidatePath("/blog");
  revalidatePath("/admin");
  revalidatePath("/sitemap.xml");
  redirect("/admin");
}

export async function createArticle(form: FormData) {
  const error = await saveArticle(form);
  if (error) throw new Error(error);
}
export async function unpublishArticle(form: FormData) { await requireAdmin(); const id = Number(form.get("id")); await adminSupabase().from("blog_articles").update({ status: "draft" }).eq("id", id); revalidatePath("/blog"); revalidatePath("/admin"); revalidatePath("/sitemap.xml"); }
export async function deleteArticle(form: FormData) { await requireAdmin(); const id = Number(form.get("id")); await adminSupabase().from("blog_articles").delete().eq("id", id); revalidatePath("/blog"); revalidatePath("/admin"); revalidatePath("/sitemap.xml"); }
