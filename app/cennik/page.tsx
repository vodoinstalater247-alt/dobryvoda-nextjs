import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock3, Phone, ShieldCheck } from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import FloatingPhoneButton from "@/components/FloatingPhoneButton";
import { Button } from "@/components/ui/button";
import { businessProfile } from "@/lib/business-profile";
import { makeBreadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Cenník vodoinštalatérskych prác Bratislava | Dobrý vodár",
  description:
    "Orientačný cenník vodoinštalatérskych prác v Bratislave. Výmena batérie, oprava WC, montáž potrubia, krtkovanie a havarijný servis.",
  alternates: { canonical: "https://dobryvodar.sk/cennik" },
};

import { priceGroups } from "@/lib/price-groups";
const detail: Record<string,string> = {
  "Montáž vodomeru": "vymena-vodomeru",
  "Montáž odpadového potrubia": "vymena-odpadoveho-potrubia",
  "Silikónovanie vane": "silikonovanie-vane-a-sprchy",
  "Montáž sprchovej vaničky": "montaz-sprchovej-vanicky",
  "Čistenie sifónu": "cistenie-sifonu",
  "Výmena sprchovej batérie": "vymena-sprchovej-baterie",

  "Havarijná oprava úniku vody": "havarijna-sluzba",
  "Oprava vodovodnej batérie": "oprava-baterie",
  "Silikónovanie sprchového kúta": "oprava-sprchoveho-kuta",
  "Montáž závesného WC": "montaz-wc",
  "Montáž vane": "montaz-vane",
  "Pripojenie drezu": "montaz-drezu",
  "Pripojenie práčky": "zapojenie-pracky",
  "Pripojenie umývačky riadu": "zapojenie-umyvacky",
  "Výmena radiátorového ventilu": "vymena-radiatoroveho-ventilu",
  "Kamerová diagnostika kanalizácie": "kamerova-kontrola-kanalizacie",
  "Výmena WC misy": "montaz-wc",
  "Urgentný výjazd": "havarijna-sluzba",
  "Výmena sprchového sifónu": "oprava-sprchoveho-kuta"
};

const breadcrumbSchema = makeBreadcrumbSchema([
  { name: "Domov", url: "https://dobryvodar.sk" },
  { name: "Cenník", url: "https://dobryvodar.sk/cennik" },
]);

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Vodoinštalatérske práce v Bratislave",
  serviceType: "Vodoinštalatérske práce",
  provider: { "@id": "https://dobryvodar.sk/#business" },
  areaServed: { "@type": "City", name: "Bratislava" },
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "EUR",
    lowPrice: "15",
    offerCount: priceGroups.reduce((total, group) => total + group.items.length, 0),
  },
};

export default function PriceListPage() {
  return (
    <main className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Navbar />

      <section className="bg-secondary/30 pb-16 pt-10 md:pb-20 md:pt-32">
        <div className="container mx-auto px-4">
          <nav aria-label="Drobečková navigácia" className="mb-7 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary">Domov</Link><span className="px-2">/</span><span>Cenník</span>
          </nav>
          <div className="max-w-3xl">
            <span className="mb-4 block text-sm font-semibold uppercase tracking-[0.16em] text-primary">Transparentné ceny</span>
            <h1 className="font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl">Cenník vodoinštalatérskych prác v Bratislave</h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">Orientačné ceny najčastejších opráv, montáží a havarijných výjazdov. Pred začiatkom práce vždy potvrdíme postup aj cenu.</p>
          </div>
          <div className="mt-9 flex flex-wrap gap-2">
            {priceGroups.map((group) => <a key={group.id} href={`#${group.id}`} className="rounded-full border border-primary/20 bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary">{group.title}</a>)}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 lg:grid-cols-2">
            {priceGroups.map((group) => (
              <section id={group.id} key={group.id} className="scroll-mt-28 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                <h2 className="border-b border-border bg-primary px-6 py-5 font-display text-2xl font-bold text-primary-foreground">{group.title}</h2>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[380px] text-left">
                    <thead className="sr-only"><tr><th>Práca</th><th>Cena</th></tr></thead>
                    <tbody>
                      {group.items.map(([name, price]) => (
                        <tr key={name} className="border-b border-border last:border-0 hover:bg-secondary/30">
                          <td className="px-6 py-4 text-sm font-medium text-foreground sm:text-base">{detail[name] ? <Link className="hover:underline text-primary" href={"/sluzby/"+detail[name]}>{name}</Link> : name}</td>
                          <td className="whitespace-nowrap px-6 py-4 text-right text-sm font-bold text-primary sm:text-base">{price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            ))}
          </div>

          <section className="mt-12 rounded-2xl border border-primary/15 bg-secondary/40 p-6 md:p-8">
            <h2 className="font-display text-2xl font-bold text-foreground">Dôležité informácie k cenám</h2>
            <ul className="mt-5 grid gap-3 text-muted-foreground md:grid-cols-2">
              {[
                "Uvedené ceny sú orientačné a predstavujú cenu za prácu.",
                "Cena materiálu nie je zahrnutá, pokiaľ nie je uvedené inak.",
                "Konečná cena závisí od náročnosti práce a technického stavu zariadenia.",
                "Pri väčšom rozsahu prác sa cena stanovuje individuálne.",
              ].map((item) => <li className="flex gap-3" key={item}><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />{item}</li>)}
            </ul>
          </section>

          <section className="mt-6 grid gap-5 rounded-2xl bg-foreground p-7 text-primary-foreground md:grid-cols-[1fr_auto] md:items-center md:p-9">
            <div>
              <div className="flex items-center gap-2 text-primary"><Clock3 className="h-5 w-5" /><span className="font-semibold">Havarijná služba 24/7</span></div>
              <h2 className="mt-3 font-display text-2xl font-bold">Potrebujete rýchlu pomoc?</h2>
              <p className="mt-2 max-w-2xl text-primary-foreground/75">Pri havárii vody sa snažíme vyraziť do 2 hodín v Bratislave a okolí.</p>
            </div>
            <Button size="lg" asChild><a href={`tel:${businessProfile.phone}`}><Phone className="mr-2 h-5 w-5" />{businessProfile.phoneDisplay}</a></Button>
          </section>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm text-muted-foreground">
            <Link href="/oprava-wc" className="hover:text-primary">Oprava WC</Link>
            <Link href="/montaz-baterie" className="hover:text-primary">Montáž batérie</Link>
            <Link href="/vymena-rozvodov" className="hover:text-primary">Výmena rozvodov</Link>
            <Link href="/krtkovanie" className="hover:text-primary">Krtkovanie odpadu</Link>
            <Link href="/filtre-na-vodu" className="hover:text-primary">Filtre na vodu</Link>
            <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" />Poistenie zodpovednosti za škodu</span>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingPhoneButton />
    </main>
  );
}
