import Link from "next/link";
import ServiceFinder from "@/components/ServiceFinder";
import type { Metadata } from "next";
import { Phone } from "lucide-react";
import BlogSiteShell from "@/components/BlogSiteShell";
import { directory } from "@/lib/service-directory";
import { businessProfile as company } from "@/lib/business-profile";

const title = "Vodoinštalatérske služby Bratislava a okolie | Dobrý Vodár";
const description = "Vyberte si opravu, montáž či havarijný výjazd v Bratislave a okolí. Pozrite si možnosti zapojenia spotrebičov, opravy WC, kúrenia a čistenia odpadov.";
const url = company.website + "/sluzby";
export const metadata: Metadata = { title, description, alternates: { canonical: url },
  openGraph: { title, description, url }, twitter: { title, description } };


export default function Services() {
  return <BlogSiteShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
      "@context":"https://schema.org", "@type":"ItemList", url,
      itemListElement:directory.map((item,i)=>({"@type":"ListItem",position:i+1,name:item.name,url:company.website+item.href}))
    })}}/>
    <div className="container mx-auto -mt-12 pb-16 md:-mt-3">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div><Link prefetch={false} href="/oblasti-posobenia" className="text-sm font-semibold text-primary hover:underline">Bratislava a okolie</Link>
        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">Naše služby</h1>
        <p className="mt-3 text-muted-foreground">Vyberte si, s čím potrebujete pomôcť. Ceny prác nájdete v <a className="font-semibold text-primary underline" href="/cennik">cenníku</a>.</p></div>
        <a className="flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-white" href={"tel:"+company.phone}><Phone size={18}/>{company.phoneDisplay}</a>
      </div>
      <ServiceFinder/>
    </div>
  </BlogSiteShell>;
}
