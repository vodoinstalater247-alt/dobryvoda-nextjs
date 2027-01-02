"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { categories } from "@/lib/service-directory";

export default function ServiceMenu({ en, mobile = false }: { en: boolean; mobile?: boolean }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function close(e: Event) {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, [open]);
  return <div ref={root} onKeyDown={e => {
    if (e.key === "Escape") { setOpen(false); trigger.current?.focus(); }
  }}>
    <button ref={trigger} aria-expanded={open} onClick={() => setOpen(!open)}
      className={"flex items-center gap-1 font-medium hover:text-primary " + (mobile ? "w-full justify-between py-2" : "text-foreground/80")}>
      {en ? "Services" : "Služby"} <ChevronDown size={16} className={open ? "rotate-180" : ""}/>
    </button>
    <div hidden={!open} className={mobile ? "mt-2 rounded-xl bg-accent/40 p-4" : "absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-auto border-y bg-card shadow-xl"}>
      <div className={mobile ? "" : "container mx-auto py-7"}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b pb-4">
          <Link prefetch={false} className="flex items-center gap-2 font-bold text-primary hover:underline" href="/sluzby">{en ? "All services" : "Všetky služby"} <ArrowRight size={17}/></Link>
          <Link prefetch={false} href="/oblasti-posobenia" className="text-sm font-semibold hover:underline">{en ? "Service areas" : "Oblasti pôsobenia"}</Link>
        </div>
        <div className={mobile ? "space-y-5" : "grid grid-cols-4 gap-7"}>
          {categories.map(group => <div key={group.title}>
            <p className="mb-2 font-bold text-primary">{en ? group.english : group.title}</p>
            {group.links.map(item => <a key={item.href} href={item.href} className={"block text-sm hover:text-primary hover:underline " + (mobile ? "py-2" : "py-1")}>{en ? item.en : item.name}</a>)}
          </div>)}
        </div>
      </div>
    </div>
  </div>;
}
