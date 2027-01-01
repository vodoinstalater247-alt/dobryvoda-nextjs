"use client";
import Link from "next/link";
import { useState, useEffect, type FormEvent } from "react";
import { saveArticle } from "../actions";

export default function Editor() {
  const [preview,setPreview] = useState("");
  const [day,setDay] = useState("");
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState("");
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    const file = data.get("cover");
    if (file instanceof File && file.size > 900000) {
      setError("Vyberte fotografiu do 900 kB.");
      return;
    }
    setBusy(true);
    setError("");
    try { setError(await saveArticle(data)); }
    catch { setError("Skontrolujte zoznam článkov pred opätovným odoslaním."); }
    finally { setBusy(false); }
  }
  const input="mt-1 block w-full rounded-lg border bg-background p-3";
  return <form onSubmit={submit} className="mx-auto max-w-3xl space-y-5">
    <Link href="/admin" className="font-semibold text-primary hover:underline">← Späť do správy</Link>
    <h1 className="text-3xl font-bold">Nový článok</h1>
    <label className="block font-medium">Nadpis<input required maxLength={240} name="title" className={input}/></label>
    <label className="block font-medium">Krátky popis<textarea name="excerpt" className={input} rows={3}/></label>
    <label className="block font-medium">Obsah (HTML)<textarea required name="content" className={input+" font-mono"} rows={14}/></label>
    <label className="block font-medium">SEO title<input name="seo_title" className={input}/></label>
    <label className="block font-medium">SEO description<textarea name="seo_description" className={input} rows={3}/></label>
    <div className="rounded-xl border p-5">
      <label className="block font-medium">Titulná fotografia<input type="file" name="cover" accept="image/jpeg,image/png,image/webp" className={input} onChange={e=>{const f=e.target.files?.[0];setPreview(f?URL.createObjectURL(f):"");}}/></label>
      <p className="mt-2 text-sm">JPEG, PNG alebo WebP do 900 kB. Fotografia bude verejná po uložení. Bez fotografie sa použije predvolená obálka.</p>
      {preview && <div role="img" aria-label="Náhľad obálky" className="mt-3 aspect-video rounded-lg bg-contain bg-center bg-no-repeat" style={{backgroundImage:"url("+preview+")", backgroundColor:"#edf4f8"}}/>}
    </div>
    <label className="block font-medium">Dátum publikovania<input name="day" type="date" className={input} value={day} onChange={e=>setDay(e.target.value)}/></label>
    <p>Bez dátumu sa článok zverejní ihneď. Vybraný deň sa zverejní o 8.00 bratislavského času.</p>
    {error && <p role="alert" className="text-red-700">{error}</p>}
    <button type="submit" disabled={busy} className="rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground disabled:opacity-50">{busy?"Ukladám…":day?"Naplánovať článok":"Publikovať"}</button>
  </form>;
}
