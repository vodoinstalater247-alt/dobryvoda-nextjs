import { ArrowRight, BookOpen, Check, ChevronRight, Clock3, MapPin, MessageCircle, Phone, Wrench } from "lucide-react";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogSiteShell from "@/components/BlogSiteShell";
import { businessProfile as company } from "@/lib/business-profile";
import { districts } from "@/lib/districts";

const root = "/oblasti-posobenia";
type District = (typeof districts)[number];
const isTown = (d: District) => String(d.zone) === "Okolie";
type Props = { params: Promise<{ district?: string[] }> };

const rates = {
  leak: ["Oprava úniku vody", 50, "oprava-potrubia"],
  check: ["Kontrola a diagnostika poruchy", 40, "oprava-potrubia"],
  valve: ["Výmena ventilu", 40, "vymena-ventilov"],
  tap: ["Výmena vodovodnej batérie", 50, "montaz-baterie"],
  kitchen: ["Výmena kuchynskej batérie", 50, "montaz-baterie"],
  sink: ["Pripojenie drezu", 50, "montaz-sanity"],
  basin: ["Pripojenie umývadla", 50, "montaz-umyvadla"],
  siphon: ["Výmena sifónu", 40, "vymena-sifonu"],
  trap: ["Čistenie sifónu", 40, "upchaty-odpad"],
  drain: ["Čistenie odpadu", 60, "upchaty-odpad"],
  clean: ["Krtkovanie odpadu", 80, "krtkovanie"],
  camera: ["Kamerová diagnostika kanalizácie", 40, "kanalizacia"],
  rad: ["Výmena radiátorového ventilu", 70, "oprava-kurenia"],
  head: ["Výmena termostatickej hlavice", 25, "oprava-kurenia"],
  bleed: ["Odvzdušnenie radiátora", 20, "oprava-kurenia"],
  water: ["Montáž vodovodného potrubia", 15, "vymena-rozvodov"],
  waste: ["Montáž odpadového potrubia", 15, "vymena-rozvodov"],
  wc: ["Oprava WC", 50, "oprava-wc"],
  inlet: ["Výmena napúšťacieho ventilu WC", 40, "oprava-wc"],
  outlet: ["Výmena vypúšťacieho ventilu WC", 50, "oprava-wc"],
  bath: ["Výmena vaňového sifónu", 80, "vymena-sifonu"],
  seal: ["Silikónovanie vane", 60, "montaz-sanity"],
  washer: ["Výmena práčkového ventilu", 40, "vymena-ventilov"],
  machine: ["Pripojenie práčky", 30, "zapojenie-spotrebicov"],
  dishwasher: ["Pripojenie umývačky riadu", 30, "zapojenie-spotrebicov"],
  showertray: ["Montáž sprchovej vaničky", 100, "montaz-sprchy"],
  shower: ["Montáž sprchového kúta", 150, "montaz-sprchy"],
  module: ["Montáž modulu Geberit", 150, "montaz-sanity"],
  hung: ["Montáž závesného WC", 100, "montaz-sanity"],
  mixer: ["Výmena sprchovej batérie", 50, "montaz-baterie"],
  thermo: ["Výmena termostatickej batérie", 60, "montaz-baterie"],
  hose: ["Výmena sprchovej hadice", 20, "montaz-sprchy"],
} as const;
const basic = ["leak", "wc", "tap", "drain", "clean", "siphon", "basin", "machine", "rad", "water"] as const;
const pathFor = (d?: District) => d ? root + "/" + d.slug : root;

function findDistrict(parts?: string[]) {
  if (!parts?.length) return;
  const area = districts.find(d => d.slug === parts[0]);
  if (!area || parts.length !== 1) notFound();
  return area;
}

export function generateStaticParams() {
  return [{ district: [] as string[] }, ...districts.map(d => ({ district: [d.slug] }))];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = findDistrict((await params).district);
  const title = d ? "Vodoinštalatér " + d.name + " – Vodár 24/7 | Dobrý Vodár" : "Vodár v Bratislave a okolí | Dobrý Vodár";
  const description = d ? "Vodár " + d.where + " – " + rates[d.services[0]][0].toLowerCase() + " od " + rates[d.services[0]][1] + (d.services[0] === "water" ? " €/bm" : " €") + " bez materiálu. Pozrite si ceny a možnosti opravy. Havarijná služba 24/7 na " + company.phoneDisplay + "." : "Vodár pre 17 mestských častí Bratislavy aj pre Šamorín, Stupavu a Pezinok. Pozrite si ceny opráv, možnosti montáže a kontakt na vodoinštalatérsku pohotovosť.";
  const url = company.website + pathFor(d);
  return { title, description, alternates: { canonical: url },
    openGraph: { type: "website", title, description, url, locale: "sk_SK" } };
}

function Contact({ area }: { area?: District }) {
  const message = "Dobrý deň, potrebujem vodára " + (area?.where ?? "v Bratislave") + ". ";
  return <div className="flex flex-wrap gap-3">
    <a className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-lg font-bold text-white shadow-sm hover:bg-primary-dark" href={"tel:" + company.phone}><Phone size={20}/>{company.phoneDisplay}</a>
    <a className="inline-flex items-center gap-2 rounded-xl border border-emerald-700/25 bg-white px-5 py-3 font-bold text-emerald-800 hover:bg-emerald-50" href={"https://wa.me/" + company.phone.slice(1) + "?text=" + encodeURIComponent(message)}><MessageCircle size={20}/>WhatsApp</a>
  </div>;
}

function Directory() {
  return <div className="mx-auto max-w-6xl px-5 py-10 md:py-14">
    <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-2xl font-bold md:text-3xl">Vyberte mestskú časť alebo mesto</h2>
      <a href="/cennik" className="flex items-center gap-2 font-semibold text-primary hover:underline">Cenník služieb <ArrowRight size={17}/></a>
    </div>
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {["I","II","III","IV","V","Okolie"].map(zone=><section key={zone} className="rounded-2xl border bg-card p-5 shadow-sm">
        <h3 className="mb-2 flex items-center gap-2 border-b pb-3 font-bold text-primary"><MapPin size={18}/> {zone==="Okolie"?"Okolie Bratislavy":"Bratislava "+zone}</h3>
        {districts.filter(d=>d.zone===zone).map(d=><a href={pathFor(d)} key={d.slug} className="flex items-center justify-between gap-1 rounded-lg px-2 py-2.5 font-semibold hover:bg-accent hover:text-primary">{d.name}<ChevronRight size={17} className="text-primary"/></a>)}
      </section>)}
      <section id="kontakt" className="col-span-full scroll-mt-28 rounded-2xl bg-primary p-6 text-white"><Clock3 size={28}/><h3 className="mt-4 text-xl font-bold">Havarijná služba 24/7</h3><p className="my-4 leading-relaxed">Pri úniku vody volajte priamo. Uveďte ulicu, číslo domu a či sa podarilo zastaviť vodu. Termín a cenu výjazdu si dohodneme telefonicky.</p><a href={"tel:"+company.phone} className="text-xl font-bold underline underline-offset-4">{company.phoneDisplay}</a></section>
    </div>
  </div>;
}

const reviews = {
  "1": [
    "Bartolomej Proščák",
    "Profesionálny prístup, dobrá cena a kvalitná práca. Vymenený celý sprchový kút, sprchový systém, termostatická batéria. Demontáž, montáž, odvoz, dovoz. Všetko v poriadku. Určite ak budeme potrebovať, opätovne sa obrátime na Dobrého vodára. Odporúčame."
  ],
  "3": [
    "Viktor Bab",
    "S inštalatérskymi službami som maximálne spokojný. Prerábal mi radiátory a práca bola urobená rýchlo, kvalitne a za veľmi rozumnú cenu. Oceňujem profesionálny prístup, spoľahlivosť a detailné spracovanie. Určite odporúčam každému, kto hľadá kvalitného inštalatéra."
  ],
  "4": [
    "Yaroslava Svitlyk",
    "Som veľmi spokojná so službami. Prišiel rýchlo, všetko profesionálne vysvetlil a problém vyriešil za chvíľu. Určite odporúčam."
  ],
  "5": [
    "Miroslava Š.",
    "Mali sme dlhodobý problém – vlhla nám stena. Nevedeli sme prísť na to, z čoho to je, tak sme zavolali pána. Do 30 minút bola príčina nájdená a problém vyriešený, a hlavne za adekvátnu cenu. Klobúk dole."
  ],
  "6": [
    "Richard Tekel",
    "Spokojnosť. Rýchla reakcia, mal som šťastie na skorý termín a havária v stúpačke bola vyriešená bez problémov. Veľmi dobrý prístup."
  ]
} as const;

function Details({ d }: { d: District }) {
  const [author, quote] = reviews[d.review];
  const services = Array.from(new Set([...d.services, ...basic]));
  const schema = {
    "@context": "https://schema.org", "@type":"Service", name:"Vodoinštalatér " + d.name,
    url: company.website + pathFor(d), serviceType: "Vodoinštalatérske služby",
    provider: {"@type":"Plumber", name:company.brandName, telephone:company.phone, url:company.website},
    areaServed: isTown(d) ? {"@type":"City",name:d.name} : {"@type":"AdministrativeArea",name:"Bratislava – "+d.name},
  };
  return <div className="mx-auto max-w-6xl px-5 py-10 md:py-14">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
    <section className="mb-10 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-primary p-6 text-white md:p-8">
      <div className="max-w-2xl">
        <h2 className="flex items-center gap-3 text-xl font-bold md:text-2xl"><Clock3 className="shrink-0"/>Havarijná služba 24/7 {d.where}</h2>
        <p className="mt-2 leading-7">Pri úniku vody volajte priamo. Uveďte adresu, miesto úniku a či voda stále tečie. Dostupnosť a cenu výjazdu si dohodneme telefonicky.</p>
      </div>
      <a href={"tel:"+company.phone} className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-lg font-bold text-primary hover:underline"><Phone size={20}/>{company.phoneDisplay}</a>
    </section>
    <div className="grid items-start gap-8 lg:grid-cols-[1.25fr_1fr]">
      <section>
        <h2 className="text-2xl font-bold md:text-3xl">Služby a ceny práce</h2>
        <p className="mb-5 mt-2 text-muted-foreground">Orientačné ceny bez materiálu. Presnú cenu potvrdíme pred začiatkom práce.{isTown(d) && " Cenu výjazdu mimo Bratislavy si dohodneme telefonicky pri objednávke."}</p>
        <div className="divide-y overflow-hidden rounded-2xl border bg-white shadow-sm">
          {services.map(key=>{const [label,price,slug]=rates[key];return <a key={key} href={"/"+slug} className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-accent sm:px-5">
            <span className="font-medium">{label}</span><span className="flex shrink-0 items-center gap-1 font-bold text-primary">od {price} €{key==="water"||key==="waste"?"/bm":""}<ChevronRight size={15}/></span>
          </a>})}
        </div>
        <a href="/cennik" className="mt-5 inline-flex items-center gap-2 font-bold text-primary hover:underline">Celý cenník <ArrowRight size={18}/></a>
      </section>
      <aside className="space-y-5">
        <section className="rounded-2xl border bg-card p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary"><Wrench size={17}/>Vodár {d.where}</div>
          <h2 className="text-2xl font-bold">{d.topic}</h2>
          <p className="my-4 leading-7">{d.intro}</p><p className="leading-7">{d.tip}</p>
          <a className="mt-5 flex items-start gap-3 border-t pt-4 font-semibold text-primary hover:underline" href={d.article}><BookOpen className="mt-1 shrink-0" size={18}/>{d.articleTitle}</a>
        </section>
        <section className="rounded-2xl bg-accent p-6">
          <h2 className="text-xl font-bold">Časté otázky pred objednaním</h2>
          {[[d.question,d.answer],
            [d.followUp,d.explanation],
            ["Čo je zahrnuté v cene práce?", "Pri položke „"+rates[d.services[0]][0]+"“ je uvedená základná cena práce bez materiálu. Náhradné diely a ďalšie potrebné úkony s vami prejdeme pred začiatkom opravy."],
            [isTown(d)?"Ako sa počíta výjazd mimo Bratislavy?":"Čo ak treba odstaviť vodu v bytovom dome?", isTown(d)?"Pri objednávke uveďte presnú adresu. Cenu dopravy a možný termín si potvrdíme telefonicky ešte pred výjazdom.":"Ak je potrebná odstávka spoločného rozvodu, dohodnite so správcom prístup k uzáverom a termín odstávky. Dajte nám vedieť, kto bude na mieste."],
            ["Koľko stojí havarijný zásah?", "Havarijná oprava úniku vody stojí od 80 € za prácu bez materiálu. Urgentný výjazd aj práca mimo pracovného času sa oceňujú individuálne."],["Ako si dohodnem termín?", "Zavolajte na "+company.phoneDisplay+" alebo pošlite cez WhatsApp fotografiu, adresu a krátky opis poruchy. Dostupnosť vám potvrdíme priamo."]].map(([q,a])=><details key={q} className="mt-4 border-t border-primary/20 pt-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2 leading-7">{a}</p></details>)}
        </section>
      </aside>
    </div>
    <section className="mt-10 rounded-2xl border bg-card p-6 md:p-8">
      <h2 className="text-2xl font-bold">{d.serviceHeading} {d.where}</h2>
      <p className="mt-3 max-w-4xl leading-7">{d.serviceDetail}</p>
      <a className="mt-4 inline-flex items-center gap-2 font-semibold text-primary hover:underline" href={"/"+d.relatedService}>
        {d.serviceHeading} – podrobnosti o službe <ArrowRight size={17}/>
      </a>
    </section>
    <section className="mt-12 border-t pt-10">
      <h2 className="mb-6 text-2xl font-bold md:text-3xl">Prečo si vybrať Dobrého Vodára?</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {[
          ["Cena pred opravou", "Najprv prejdeme rozsah práce, materiál a cenu výjazdu. Opravu začneme po dohode s vami."],
          ["Fotografia cez WhatsApp", "Pošlite detail poruchy aj záber celého priestoru. Pomôže nám to pri výbere náhradných dielov."],
          ["Priamy kontakt 24/7", "Pri havárii nemusíte čakať na odpoveď na správu. Zavolajte a dohodnite si najbližší možný termín."]
        ].map(([label,body])=><div key={label}><h3 className="flex items-center gap-2 text-lg font-bold text-primary"><Check size={20}/>{label}</h3><p className="mt-2 leading-7">{body}</p></div>)}
      </div>
    </section>
    <section className="mt-10 grid overflow-hidden rounded-3xl bg-accent md:grid-cols-2">
      <figure className="relative min-h-64">
        <Image fill sizes="(min-width:768px) 540px, 100vw" className="object-cover" src={"/images/portfolio/"+d.example+".webp"} alt="Ukážka vodoinštalatérskej práce z portfólia firmy Dobrý Vodár"/>
        <figcaption className="absolute bottom-4 left-4 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-primary">Z nášho portfólia</figcaption>
      </figure>
      <div className="self-center p-6 md:p-10">
        <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-primary">Hodnotenie našich služieb</h2>
        <blockquote className="text-lg leading-8">„{quote}“</blockquote>
        <p className="mt-4 font-bold">{author}</p>
      </div>
    </section>
    <nav aria-label="Ďalšie lokality" className="mt-10">
      <h2 className="text-xl font-bold">Ďalšie lokality, kde vám pomôžeme</h2>
      <div className="mt-4 flex flex-wrap gap-3">{d.nearby.map(slug=>{
        const area = districts.find(item=>item.slug===slug);
        return area && <a key={slug} href={pathFor(area)} className="inline-flex items-center gap-2 rounded-xl border px-4 py-3 font-semibold text-primary hover:bg-accent"><MapPin size={16}/>{area.name}<ChevronRight size={16}/></a>;
      })}</div>
    </nav>
    <div id="kontakt" className="scroll-mt-28 mt-10 flex flex-wrap items-center justify-between gap-5 rounded-2xl border bg-card p-6"><div><h2 className="text-xl font-bold">Potrebujete vodára {d.where}?</h2><a href={root} className="mt-1 inline-block text-primary underline">Všetky lokality</a></div><Contact area={d}/></div>
  </div>;
}

export default async function Areas({ params }: Props) {
  const d = findDistrict((await params).district);
  return <BlogSiteShell>
    <section className="hero-gradient -mt-20 border-b md:-mt-8">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-5 md:pb-14">
        <nav aria-label="Navigácia" className="mb-7 flex flex-wrap items-center gap-2 text-sm text-primary">
          <a href="/">Domov</a><ChevronRight size={14}/>{d?<><a href={root}>Oblasti pôsobenia</a><ChevronRight size={14}/><span>{d.name}</span></>:<span>Oblasti pôsobenia</span>}
        </nav>
        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <div className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary"><MapPin size={18}/>{d?(isTown(d)?"Okolie Bratislavy":"Bratislava "+d.zone):"17 mestských častí · 3 mestá v okolí"}</div>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">{d?"Vodoinštalatér ":"Vodár v Bratislave a okolí"}{d&&<span className="mt-1 block text-primary">{d.name}</span>}</h1>
            <p className="my-5 max-w-lg text-lg leading-7">{d?d.lead:"Vyberte si mestskú časť Bratislavy alebo mesto v okolí. Nájdete tu ceny opráv, možnosti montáže aj praktické rady pred výjazdom vodára."}</p>
            <Contact area={d}/>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold"><span className="flex items-center gap-2"><Clock3 size={16} className="text-primary"/>Pohotovosť 24/7</span><span className="flex items-center gap-2"><Check size={17} className="text-primary"/>Cena vopred</span></div>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-accent shadow-lg lg:aspect-[5/4]">
            <Image priority fill sizes="(min-width:1024px) 490px, 95vw" src={d?"/images/portfolio/"+d.image+".webp":"/images/plumber-hero.jpg"} alt={d?"Ukážka z portfólia Dobrý Vodár – "+d.topic:"Vodoinštalatér Dobrý Vodár"} className="object-cover"/>
          </div>
        </div>
      </div>
    </section>
    {d?<Details d={d}/>:<Directory/>}
  </BlogSiteShell>;
}
