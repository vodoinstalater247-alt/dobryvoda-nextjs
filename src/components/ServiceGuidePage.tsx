import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, MessageCircle, Phone, MapPin, BookOpen } from "lucide-react";
import BlogSiteShell from "@/components/BlogSiteShell";
import { businessProfile as company } from "@/lib/business-profile";
import { makeBreadcrumbSchema } from "@/lib/structured-data";
import { guides } from "@/lib/service-guides";
import { categories, directory } from "@/lib/service-directory";
import { priceList } from "@/lib/price-groups";
import { districts } from "@/lib/districts";

type Props = { params: Promise<{slug:string}> };
export const dynamicParams = false;
export function generateStaticParams() { return guides.map(({slug}) => ({slug})); }

async function readGuide({params}: Props) {
  const {slug} = await params;
  const guide = guides.find(g => g.slug === slug);
  if (!guide) notFound();
  const url = company.website + "/sluzby/" + slug;
  const image = guide.illustration ?? ("/images/portfolio/" + guide.photo + ".webp");
  return {guide, url, image};
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const {guide:g, url, image} = await readGuide(props);
  const title = g.label + " Bratislava | Dobrý Vodár";
  const description = g.intro;
  const images = [company.website + image];
  return {title, description, alternates:{canonical:url},
    openGraph:{url, title, description, images, locale:"sk_SK", type:"website"},
    twitter:{card:"summary_large_image", title, description, images}};
}

export default async function Service(props: Props) {
  const {guide:g, url, image} = await readGuide(props);
  const parent = directory.find(x=>x.href === "/"+g.parent)!;
  const group = categories.find(c=>c.links.some(x=>x.href === "/sluzby/"+g.slug))!;
  const schema = [makeBreadcrumbSchema([
    {name:"Domov",url:company.website},{name:"Služby",url:company.website+"/sluzby"},{name:g.label,url}
  ]), {"@context":"https://schema.org","@type":"Service",url,name:g.title,description:g.intro,
    image:company.website+image, provider:{"@id":company.website+"/#business"},
    areaServed:company.serviceArea,serviceType:g.label}];
  return <BlogSiteShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
    <article className="container mx-auto -mt-12 max-w-6xl pb-16 md:-mt-3">
      <nav aria-label="Navigácia" className="mb-5 flex flex-wrap gap-2 text-sm text-muted-foreground">
        <a href="/" className="hover:underline">Domov</a> / <a href="/sluzby" className="hover:underline">Služby</a> / {g.label}
      </nav>
      <header className="grid overflow-hidden rounded-3xl bg-[#103956] text-white lg:grid-cols-[1.42fr_1fr]">
        <div className="self-center p-6 md:p-10">
          <p className="mb-4 text-sm font-semibold text-sky-200">{group.title} · Bratislava a okolie</p>
          <h1 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl xl:text-5xl">{g.title} v Bratislave</h1>
          <p className="mt-5 leading-7 text-slate-100">{g.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={"tel:"+company.phone} className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 font-bold text-[#103956] hover:bg-sky-100"><Phone size={18}/>{company.phoneDisplay}</a>
            <a href={"https://wa.me/"+company.phone.slice(1)+"?text="+encodeURIComponent("Dobrý deň, mám záujem o službu „"+g.label+"“.")} className="inline-flex items-center gap-2 rounded-xl border border-sky-200/50 px-4 py-3 font-semibold hover:bg-white/10"><MessageCircle size={19}/>WhatsApp</a>
          </div>
        </div>
        <div className={g.illustration ? "relative aspect-square w-full self-center" : "relative min-h-60 lg:min-h-80"}>
          <Image unoptimized src={image} alt={g.alt} fill priority className="object-cover"/>
          {g.illustration && <span className="absolute bottom-3 right-3 rounded bg-black/70 px-2 py-1 text-xs text-white">Ilustračný obrázok</span>}
        </div>
      </header>
      <div className="mt-9 grid items-start gap-8 lg:grid-cols-[1.42fr_1fr]">
        <section className="space-y-7">
          {g.steps.map(([name,body])=><div key={name}><h2 className="text-2xl font-bold">{name}</h2><p className="mt-3 leading-7">{body}</p></div>)}
        </section>
        <aside className="row-start-1 rounded-2xl border bg-accent/40 p-5 lg:col-start-2">
          <h2 className="mb-3 text-xl font-bold">{g.prices.length ? "Orientačné ceny práce" : "Cena na vyžiadanie"}</h2>
          {g.prices.length > 0 && <dl>{g.prices.map(k=><div key={k} className="flex items-center justify-between gap-3 border-t py-3 text-sm"><dt>{k}</dt><dd className="shrink-0 font-bold text-primary">{priceList.get(k)}</dd></div>)}</dl>}
          {g.note && <p className="my-3 leading-6">{g.note}</p>}
          <p className="mt-2 text-sm text-muted-foreground">{g.prices.length > 0 && "Ceny sú za jednotlivé úkony bez materiálu. "}Rozsah prác a cenu potvrdíme vopred.</p>
          <a className="mt-4 inline-flex items-center gap-2 font-semibold text-primary hover:underline" href="/cennik">Celý cenník <ArrowRight size={17}/></a>
        </aside>
      </div>
      <section className="my-10"><h2 className="mb-3 text-2xl font-bold">Časté otázky</h2>
        {g.faq.map(([q,a])=><details key={q} className="border-b py-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-3 max-w-3xl leading-7">{a}</p></details>)}
      </section>
      <section className="rounded-2xl bg-accent/50 p-6">
        <h2 className="text-xl font-bold">Kam k vám môžeme prísť?</h2>
        <div className="my-5 flex flex-wrap gap-3">
          {g.areas.map(slug=><a key={slug} className="inline-flex items-center gap-2 rounded-xl border bg-card px-3 py-2 font-semibold text-primary hover:underline" href={"/oblasti-posobenia/"+slug}><MapPin size={16}/>{districts.find(d=>d.slug===slug)?.name}</a>)}
          <a href="/oblasti-posobenia" className="self-center font-semibold text-primary hover:underline">Všetky lokality →</a>
        </div>
        <a href={g.blog} className="flex items-center gap-2 border-t pt-4 font-medium hover:underline"><BookOpen size={18}/>{g.article}</a>
        <a href={parent.href} className="mt-3 flex items-center gap-2 font-medium hover:underline"><ArrowRight size={18}/>{parent.name}</a>
      </section>
    </article>
  </BlogSiteShell>;
}
