export const priceGroups = [
  {
    id: "vymena-a-montaz",
    title: "Výmena a montáž",
    items: [
      ["Výmena sifónu", "od 40 €"], ["Výmena rohového ventilu (roháčika)", "od 40 €"],
      ["Výmena vodovodnej batérie", "od 50 €"], ["Výmena sprchovej batérie", "od 50 €"],
      ["Výmena termostatickej batérie", "od 60 €"], ["Výmena sprchovej hadice", "od 20 €"],
      ["Výmena sprchovej hlavice", "od 20 €"], ["Výmena sprchového setu", "od 40 €"],
      ["Výmena WC misy", "od 150 €"], ["Výmena WC nádržky", "od 60 €"],
      ["Výmena napúšťacieho ventilu WC", "od 40 €"], ["Výmena vypúšťacieho ventilu WC", "od 50 €"],
      ["Výmena WC tlačidla", "od 30 €"], ["Výmena umývadla", "od 80 €"],
      ["Výmena kuchynského drezu", "od 80 €"], ["Výmena kuchynskej batérie", "od 50 €"],
      ["Výmena práčkového ventilu", "od 40 €"], ["Výmena rohového ventilu na práčku", "od 40 €"],
    ],
  },
  {
    id: "sprchovy-kut-a-vana",
    title: "Sprchový kút a vaňa",
    items: [
      ["Výmena sprchového sifónu", "od 60 €"], ["Montáž sprchového kúta", "od 150 €"],
      ["Demontáž sprchového kúta", "od 60 €"], ["Montáž sprchovej vaničky", "od 100 €"],
      ["Demontáž sprchovej vaničky", "od 60 €"], ["Výmena vaňového sifónu", "od 80 €"],
      ["Montáž vane", "od 150 €"], ["Silikónovanie vane", "od 60 €"],
      ["Silikónovanie sprchového kúta", "od 60 €"], ["Odstránenie starého silikónu", "od 30 €"],
    ],
  },
  {
    id: "opravy-a-servis",
    title: "Opravy a servis",
    items: [
      ["Oprava WC", "od 50 €"], ["Oprava vodovodnej batérie", "od 40 €"],
      ["Oprava úniku vody", "od 50 €"], ["Výmena tesnenia", "od 30 €"],
      ["Výmena ventilu", "od 40 €"], ["Odvzdušnenie radiátora", "od 20 €"],
      ["Výmena termostatickej hlavice", "od 25 €"], ["Výmena radiátorového ventilu", "od 70 €"],
      ["Výmena radiátora", "od 100 €"], ["Kontrola a diagnostika poruchy", "od 40 €"],
    ],
  },
  {
    id: "vodoinstalacne-prace",
    title: "Vodoinštalačné práce",
    items: [
      ["Montáž vodovodného potrubia", "od 15 €/bm"], ["Montáž odpadového potrubia", "od 15 €/bm"],
      ["Pripojenie umývadla", "od 50 €"], ["Pripojenie drezu", "od 50 €"],
      ["Pripojenie práčky", "od 30 €"], ["Pripojenie umývačky riadu", "od 30 €"],
      ["Montáž vodomeru", "od 40 €"], ["Montáž filtra na vodu", "od 40 €"],
      ["Montáž Geberit modulu", "od 150 €"], ["Montáž závesného WC", "od 100 €"],
    ],
  },
  {
    id: "krtkovanie-a-kanalizacia",
    title: "Krtkovanie a kanalizácia",
    items: [
      ["Čistenie sifónu", "od 40 €"], ["Čistenie odpadu", "od 60 €"],
      ["Krtkovanie odpadu", "od 80 €"], ["Mechanické čistenie kanalizácie", "od 80 €"],
      ["Kamerová diagnostika kanalizácie", "od 40 €"],
    ],
  },
  {
    id: "havarijny-servis",
    title: "Havarijný servis",
    items: [
      ["Výjazd a diagnostika", "od 50 €"], ["Havarijná oprava úniku vody", "od 80 €"],
      ["Urgentný výjazd", "individuálna cena"], ["Práca mimo pracovného času", "individuálna cena"],
    ],
  },
] as const;

export const priceList = new Map<string, string>();
for (const group of priceGroups) {
  for (const [label, value] of group.items) priceList.set(label, value);
}
