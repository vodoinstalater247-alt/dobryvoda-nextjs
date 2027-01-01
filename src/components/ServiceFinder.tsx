"use client";

import { useState } from "react";
import { categories } from "@/lib/service-directory";
import { ArrowUpRight, Droplets, Siren, Wrench, Bath, WashingMachine, Heater, Waves, Search } from "lucide-react";
const icons = [Siren, Wrench, Bath, WashingMachine, Heater, Waves, Droplets];

const aliases: Record<string, string> = {
  "montaz-a-vymena-plynoveho-kotla": "plynový kotol kondenzačný kotol kondenzačného kotla kotly kúrenie",
  "montaz-baterie": "bateria vodovodna kohutik",
  "oprava-baterie": "bateria kohutik kartusa",
  "vymena-sprchovej-baterie": "bateria sprcha",
  "oprava-kurenia": "radiator kurenie",
  "vymena-radiatoroveho-ventilu": "radiator kurenie hlavica",
  "oprava-geberit": "zachod splachovanie nadrzka",
  "montaz-wc": "zachod toaleta",
  "oprava-wc": "zachod toaleta nadrzka splachovanie",
  "zapojenie-pracky": "pracka",
  "zapojenie-umyvacky": "umyvacka",
  "zapojenie-susicky": "susicka",
  "montaz-bidetu": "bidetova sprska",
  "montaz-drezu": "kuchynsky drez",
  "havarijna-sluzba": "pohotovost havaria unik vody",
  "vyhladavanie-uniku-vody": "unik vody detekcia",
  "montaz-vane": "vana",
  "montaz-sprchy": "sprcha",
  "cistenie-sifonu": "sifon",
  "vymena-sifonu": "sifon",
  "vymena-vodomeru": "vodomer"
};
function normalize(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();
}
function terms(s: {name:string; href:string; en:string}) {
  return normalize([s.name,s.en,aliases[s.href.split("/").pop()!] || ""].join(" "));
}

export default function ServiceFinder() {
  const [query, setQuery] = useState("");
  const words = normalize(query).split(/\s+/);
  const groups = categories.map(group => ({
    ...group, links: group.links.filter(s => words.every(w => terms(s).includes(w)))
  }));
  const count = groups.reduce((n,g) => n + g.links.length,0);
  return <>
    <div className="mb-6">
      <label className="flex items-center gap-3 rounded-xl border bg-card px-4 py-3 shadow-sm focus-within:ring-2 focus-within:ring-primary">
        <Search size={20} className="shrink-0 text-primary"/>
        <input aria-label="Hľadať službu" type="search" className="min-w-0 flex-1 bg-transparent outline-none" placeholder="Hľadať službu, napr. WC, radiátor, batéria" value={query} onChange={e=>setQuery(e.currentTarget.value)}/>
      </label>
      <p role="status" className="mt-2 text-sm text-muted-foreground">{count ? "Počet služieb: " + count : "Nenašli sme zhodu. Skúste kratší výraz alebo nám zavolajte."}</p>
    </div>
      <div className="columns-1 gap-5 md:columns-2 xl:columns-3">
        {groups.map((group,i) => {
          const Icon = icons[i];
          if (!group.links.length) return null;
          return <section key={group.title} className={"mb-5 inline-block w-full break-inside-avoid rounded-2xl border p-5 shadow-sm " + (i===0 ? "bg-[#103956] text-white" : "bg-card")}>
            <h2 className="mb-3 flex items-center gap-3 text-xl font-bold"><span className="rounded-xl bg-accent p-2 text-primary"><Icon size={22}/></span>{group.title}</h2>
            <ul>{group.links.map(s => <li data-search={terms(s)} key={s.href} className="border-t border-slate-400/25">
              <a className="flex items-center justify-between gap-2 py-3 font-medium hover:underline" href={s.href}>{s.name}<ArrowUpRight size={17} className="shrink-0 opacity-70"/></a>
            </li>)}</ul>
            {i===0 && <p className="mt-3 text-sm text-sky-100">Pri aktívnom úniku vody volajte priamo. Čas príchodu potvrdíme telefonicky.</p>}
          </section>;
        })}
      </div>
  </>;
}
