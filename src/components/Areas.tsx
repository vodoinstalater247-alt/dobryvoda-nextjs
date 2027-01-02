import Link from "next/link";
import { ArrowRight, BookOpen, Check, ChevronRight, Clock3, MapPin, MessageCircle, Phone, Wrench } from "lucide-react";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogSiteShell from "@/components/BlogSiteShell";
import { businessProfile as company } from "@/lib/business-profile";
import { districts } from "@/lib/districts";

const root = "/oblasti-posobenia";
type District = (typeof districts)[number];
const photoFocus: Partial<Record<District["slug"], string>> = {
  "karlova-ves": "50% 18%",
  "dubravka": "50% 75%",
  "devinska-nova-ves": "35% 88%",
  "cunovo": "50% 68%",
  "stupava": "50% 30%",
  "pezinok": "50% 80%",
  "samorin": "50% 70%",
  "vrakuna": "50% 75%",
};

const isTown = (d: District) => String(d.zone) === "Okolie";
type Props = { params: Promise<{ district?: string[] }> };

const rates = {
  leak: ["Oprava úniku vody", 50, "oprava-potrubia"],
  check: ["Kontrola a diagnostika poruchy", 40, "sluzby/vyhladavanie-uniku-vody"],
  valve: ["Výmena ventilu", 40, "vymena-ventilov"],
  tap: ["Výmena vodovodnej batérie", 50, "montaz-baterie"],
  kitchen: ["Výmena kuchynskej batérie", 50, "montaz-baterie"],
  sink: ["Pripojenie drezu", 50, "sluzby/montaz-drezu"],
  basin: ["Pripojenie umývadla", 50, "montaz-umyvadla"],
  siphon: ["Výmena sifónu", 40, "vymena-sifonu"],
  trap: ["Čistenie sifónu", 40, "sluzby/cistenie-sifonu"],
  drain: ["Čistenie odpadu", 60, "upchaty-odpad"],
  clean: ["Krtkovanie odpadu", 80, "krtkovanie"],
  camera: ["Kamerová diagnostika kanalizácie", 40, "sluzby/kamerova-kontrola-kanalizacie"],
  rad: ["Výmena radiátorového ventilu", 70, "sluzby/vymena-radiatoroveho-ventilu"],
  head: ["Výmena termostatickej hlavice", 25, "oprava-kurenia"],
  bleed: ["Odvzdušnenie radiátora", 20, "oprava-kurenia"],
  water: ["Montáž vodovodného potrubia", 15, "vymena-rozvodov"],
  waste: ["Montáž odpadového potrubia", 15, "sluzby/vymena-odpadoveho-potrubia"],
  wc: ["Oprava WC", 50, "oprava-wc"],
  inlet: ["Výmena napúšťacieho ventilu WC", 40, "oprava-wc"],
  outlet: ["Výmena vypúšťacieho ventilu WC", 50, "oprava-wc"],
  bath: ["Výmena vaňového sifónu", 80, "vymena-sifonu"],
  seal: ["Silikónovanie vane", 60, "sluzby/silikonovanie-vane-a-sprchy"],
  washer: ["Výmena práčkového ventilu", 40, "vymena-ventilov"],
  machine: ["Pripojenie práčky", 30, "sluzby/zapojenie-pracky"],
  dishwasher: ["Pripojenie umývačky riadu", 30, "sluzby/zapojenie-umyvacky"],
  showertray: ["Montáž sprchovej vaničky", 100, "sluzby/montaz-sprchovej-vanicky"],
  shower: ["Montáž sprchového kúta", 150, "montaz-sprchy"],
  module: ["Montáž modulu Geberit", 150, "montaz-sanity"],
  hung: ["Montáž závesného WC", 100, "sluzby/montaz-wc"],
  mixer: ["Výmena sprchovej batérie", 50, "sluzby/vymena-sprchovej-baterie"],
  thermo: ["Výmena termostatickej batérie", 60, "montaz-baterie"],
  hose: ["Výmena sprchovej hadice", 20, "montaz-sprchy"],
} as const;
const basic = ["leak", "wc", "tap", "drain", "clean", "siphon", "basin", "machine", "rad", "water"] as const;

function guidePath(key: (typeof basic)[number], title: string) {
  if (key === "machine" && title.includes("umývačk")) return "/sluzby/zapojenie-umyvacky";
  if (key === "rad" && !title.includes("ventilu")) return "/oprava-kurenia";
  if (key === "tap" && title.startsWith("Oprava")) return "/sluzby/oprava-baterie";
  return "/" + rates[key][2];
}

type Guide = readonly [key: (typeof basic)[number], title: string, detail: string];
const serviceGuides: Record<District["slug"], readonly [Guide, Guide, Guide, Guide]> = {
  "stare-mesto": [
    ["water","Výmena rozvodov v byte","Pri obnove kúpeľne najprv určíme, kde sa bytové potrubie napája na stúpačku. Podľa toho dohodneme so zákazníkom rozsah výmeny a potrebnú odstávku vody."],
    ["drain","Pomalý odtok v kúpeľni","Ak voda stojí iba vo vani, preveríme jej sifón. Keď súčasne buble aj umývadlo, skontrolujeme spoločný úsek odpadu."],
    ["rad","Oprava ventilu na radiátore","Kvapky pri hlavici a voda zo spoja pod radiátorom môžu mať rôzne príčiny. Vodár preverí miesto úniku a vysvetlí, či bude potrebné vypustiť časť sústavy."],
    ["wc","Oprava vysoko zavesenej nádržky WC","Pri staršej nádržke pomôže fotka splachovacej rúry aj mechanizmu. Podľa typu preveríme, či sa dá vymeniť len tesnenie alebo celý ventil."],
  ],
  "ruzinov": [
    ["machine","Zapojenie umývačky riadu","Pred zasunutím spotrebiča do linky skontrolujeme, či hadice neprekážajú zásuvkám. Pri skúšobnom vypúšťaní overíme tesnosť napojenia na sifón."],
    ["wc","Pretekajúce WC","Ak nádržka každých pár minút dopúšťa vodu, preveríme tesnenie vypúšťacieho ventilu aj výšku hladiny. Diel vyberieme podľa typu splachovania."],
    ["rad","Výmena radiátorového ventilu","Radiátor kúri aj pri stiahnutej hlavici? Najskôr rozlíšime poruchu hlavice od problému s ventilom, aby sa nemenili oba diely zbytočne."],
    ["leak","Únik vody v kuchynskej linke","Pri mokrom dne skrinky skúšame prívod vody a odtok oddelene. Pomôže nám vedieť, či sa voda objaví aj vtedy, keď drez nepoužívate."],
  ],
  "vrakuna": [
    ["wc","Oprava WC pri zatekaní pod misou","Keď sa po spláchnutí objaví mláčka, vodoinštalatér skontroluje prívod z nádržky aj odpadovú manžetu. Dôležité je, na ktorej strane misy sa voda ukáže ako prvá."],
    ["machine","Napojenie práčky na odpad","Ak sa voda pri vypúšťaní práčky objavuje pri stene, preveríme uchytenie hadice a priechodnosť odpadu. Po oprave skontrolujeme tesnosť počas skúšobného cyklu."],
    ["tap","Výmena kúpeľňovej batérie","Pri nástennej batérii overíme rozstup prívodov. Ak voda uniká len pri prepnutí na sprchu, skontrolujeme aj prepínač a hadicu."],
    ["rad","Oprava slabo kúriaceho radiátora","Pri objednávke uveďte, či sú studené aj ostatné radiátory v byte. Pomôže to rozlíšiť miestnu poruchu ventilu od problému v rozvode kúrenia."],
  ],
  "podunajske-biskupice": [
    ["leak","Oprava potrubia pri vodomere","Pri vlhkom spoji určíme, či voda uniká pred meradlom alebo za ním. Pri poruche na spoločnom rozvode upresníme, čo riešiť so správcom domu."],
    ["clean","Krtkovanie domového odpadu","Ak pri vypustení vane vystupuje voda v sprche, problém môže byť za spojením odtokov. Pred čistením vyhľadáme vhodný prístup do potrubia."],
    ["wc","Pomalé napúšťanie WC","Po odstávke vody sa môže v prívode zachytiť nečistota. Preveríme prietok do nádržky aj funkciu napúšťacieho ventilu."],
    ["water","Nové rozvody vody v kuchyni","Pri presune drezu navrhneme umiestnenie prívodov podľa novej linky. Uzávery musia zostať dostupné aj po osadení spotrebičov."],
  ],
  "nove-mesto": [
    ["drain","Upchatý odtok v sprche","Ak voda stúpa nad rošt žľabu, preveríme odtokovú vložku aj potrubie pod ňou. Pri objednávke pomôže fotka žľabu zhora."],
    ["basin","Montáž umývadla so skrinkou","Pred vŕtaním overíme polohu prívodov a výšku odpadu. Sifón vyberieme tak, aby sa dali otvárať zásuvky pod umývadlom."],
    ["leak","Oprava úniku v bytovom jadre","Pri vlhkej šachte preveríme dostupné spoje cez servisné dvierka. Ak voda steká z vyššieho podlažia, vysvetlíme, kde bude potrebný ďalší prístup."],
    ["machine","Pripojenie práčky v malej kúpeľni","Pri úzkom výklenku zmeriame priestor za práčkou aj s ventilom. Hadice uložíme tak, aby ich spotrebič po zasunutí nepritlačil."],
  ],
  "raca": [
    ["tap","Montáž batérie na drez","Pri vysokej výtokovej rúre pod oknom preveríme, či sa krídlo bude dať otvoriť. Skontrolujeme aj priestor na uchytenie batérie zospodu."],
    ["clean","Krtkovanie kanalizácie v dome","Pri opakovanom upchatí zistíme, ktoré odtoky sa spomaľujú naraz. Podľa polohy čistiaceho otvoru zvolíme smer čistenia."],
    ["rad","Oprava radiátora po rekonštrukcii","Ak po úprave kúrenia zostal jeden radiátor studený, preveríme oba ventily aj zavzdušnenie. Pri výmene telesa zmeriame rozstup prípojok."],
    ["wc","Výmena splachovania v nádržke","Pri dvojtlačidlovom splachovaní vyskúšame malú aj veľkú dávku vody. Ak sa tlačidlo zasekáva, preveríme jeho ovládanie ešte pred výmenou ventilu."],
  ],
  "vajnory": [
    ["water","Rozvod vody do technickej miestnosti","Pri pridaní výlevky alebo práčky určíme trasu prívodu a miesto uzáveru. Overíme aj to, či sa dá odpad napojiť s potrebným spádom."],
    ["clean","Čistenie odpadu cez revíznu šachtu","Ak pomaly odteká voda v celom dome, pomôže informácia o polohe šachty na pozemku. Vodár preverí prístup k úseku medzi domom a šachtou."],
    ["tap","Výmena batérie pri výlevke","Pri výbere dĺžky výtoku zohľadníme hĺbku výlevky aj priestor na napúšťanie vedra. Pred montážou overíme závity prípojok."],
    ["machine","Zapojenie práčky v práčovni","Pri samostatnom odpade preveríme výšku napojenia podľa návodu spotrebiča. Pri skúške sledujeme, či odpad zvládne vypustiť vodu bez pretečenia."],
  ],
  "karlova-ves": [
    ["rad","Kvapkajúci radiátor v byte","Ak sa pri ventile tvorí hrdzavá stopa, skontrolujeme spoj aj teleso ventilu. Pri potrebnej odstávke kúrenia dohodneme postup s vami a so správcom."],
    ["drain","Upchatý odpad pod vaňou","Pri vani s obkladom je dôležitý prístup cez revízne dvierka. Najskôr zistíme, či voda stojí v sifóne alebo ďalej v potrubí."],
    ["machine","Pripojenie práčky k umývadlu","Overíme, či má sifón vhodnú prípojku na hadicu. Pri vypúšťaní práčky skontrolujeme, či sa voda nevracia do umývadla."],
    ["tap","Oprava kvapkajúcej batérie","Pri pákovej batérii zistíme, či voda presakuje okolo páky alebo kvapká z výtoku. Podľa dostupnosti kartuše navrhneme opravu alebo výmenu batérie."],
  ],
  "dubravka": [
    ["wc","Oprava zabudovaného WC","Pri nefunkčnom tlačidle preveríme ovládanie cez servisný otvor za ním. Fotka tlačidla pomôže vodoinštalatérovi určiť typ nádržky."],
    ["leak","Únik vody za práčkou","Ak sa voda objaví ešte pred spustením programu, preveríme ventil a prívodnú hadicu. Pri úniku počas vypúšťania sa zameriame na odpadový spoj."],
    ["rad","Výmena termostatickej hlavice","Pri uvoľnenej hlavici overíme spôsob uchytenia na ventile. Nový typ musí sedieť na pôvodný ventil a mať priestor na otáčanie."],
    ["water","Výmena potrubia v bytovom jadre","Pri prestavbe jadra prejdeme polohu batérií, práčky a WC podľa pôdorysu. Pred zakrytím potrubia skontrolujeme tesnosť spojov."],
  ],
  "lamac": [
    ["siphon","Výmena sifónu pod drezom","Ak sa spoj rozpojí pri posunutí koša v skrinke, preveríme dĺžku rúrok aj ich uchytenie. Novú zostavu prispôsobíme priestoru pod drezom."],
    ["rad","Oprava hlučného radiátora","Pri objednávke opíšte, či počujete bublanie alebo pískanie pri otočení hlavice. Podľa prejavu preveríme zavzdušnenie alebo reguláciu prietoku."],
    ["wc","Oprava splachovania WC kombi","Pri vode medzi nádržkou a misou skontrolujeme spojovacie skrutky a veľké tesnenie. Po oprave vyskúšame niekoľko spláchnutí za sebou."],
    ["machine","Zapojenie umývačky do hotovej linky","Pred montážou zistíme, kadiaľ povedú hadice cez susednú skrinku. Overíme, či sa k uzáveru vody dostanete aj po zasunutí umývačky."],
  ],
  "devin": [
    ["leak","Vlhká stena pri kúpeľni","Pri obhliadke porovnáme polohu škvrny s trasou prívodov a odpadu. Pomôže, ak viete, či sa škvrna zväčšuje po kúpaní alebo aj cez noc."],
    ["water","Výmena rozvodov v rodinnom dome","Pri postupnej rekonštrukcii určíme, kde sa dá oddeliť opravovaná vetva. Vopred prejdeme, ktoré odberné miesta budú počas práce mimo prevádzky."],
    ["clean","Krtkovanie kuchynského odpadu","Ak sa drez po vyčistení sifónu znova upchá, preveríme dlhší úsek potrubia smerom k hlavnému odpadu. Po čistení napustíme drez a sledujeme, ako rýchlo voda odtečie."],
    ["tap","Výmena vaňovej batérie","Pri batérii na okraji vane zistíme, ako sa dostať k hadiciam zdola. Pri nástennej verzii zmeriame vzdialenosť prípojok a dosah výtoku nad vaňou."],
  ],
  "devinska-nova-ves": [
    ["drain","Voda sa vracia do drezu","Ak drez buble pri vypúšťaní umývačky, preveríme spoločný odtok za sifónom. Po vyčistení vyskúšame odtok aj pri väčšom prietoku."],
    ["wc","Oprava hlučnej nádržky WC","Keď pískanie trvá počas celého napúšťania, preveríme prívodný ventil a mechanizmus v nádržke. Overíme aj to, či sa po naplnení prívod úplne uzavrie."],
    ["rad","Výmena radiátora v byte","Na prípravu výmeny pomôže fotka celého radiátora s oboma prípojkami. Zmeriame rozmery telesa a preveríme možnosť uzavrieť ho bez odstávky celej stúpačky."],
    ["leak","Oprava netesnej prípojky vody","Pri kvapkaní pod umývadlom skontrolujeme rohový ventil a oba konce prívodnej hadičky. Po výmene poškodeného dielu preveríme spoj pod tlakom."],
  ],
  "zahorska-bystrica": [
    ["drain","Čistenie sprchového žľabu","Pri pomalom odtoku preveríme, či nečistoty zostali pod roštom alebo v odpadovej rúre. Po vyčistení vyskúšame odtok pri pustenej sprche."],
    ["water","Prívod vody do druhej kúpeľne","Pri novej kúpeľni na poschodí prejdeme trasu teplej aj studenej vody. Umiestnenie uzáverov navrhneme tak, aby sa dala každá kúpeľňa odstaviť samostatne, ak to rozvody umožnia."],
    ["basin","Montáž dvojitého umývadla","Pri dvoch umývadlách nad jednou skrinkou zameriame priestor pre oba sifóny. Skontrolujeme, či odpad zvláda aj súčasné vypustenie oboch umývadiel."],
    ["tap","Výmena termostatickej batérie","Ak v sprche kolíše teplota, porovnáme ju s vodou v umývadle. Pred výmenou batérie preveríme funkciu termostatu a prívod teplej vody."],
  ],
  "petrzalka": [
    ["rad","Oprava radiátora v paneláku","Ak radiátor hreje iba pri prívode, skontrolujeme ventil aj prietok cez teleso. Pri poruche na viacerých podlažiach môže byť potrebná súčinnosť správcu."],
    ["drain","Upchatý odtok v kúpeľni","Keď pri vypustení umývadla stúpa voda vo vani, preveríme spoločnú vetvu až po napojenie na stúpačku. Ak majú problém aj susedia, povedzte nám to už pri telefonáte."],
    ["machine","Napojenie práčky na odpad","Pri výmene práčky v bytovom jadre overíme stav pôvodného ventilu aj sifónu v stene. Hadicu upevníme a spoj skontrolujeme počas skúšobného cyklu."],
    ["leak","Únik vody pri stúpačke","Ak za dvierkami pri WC kvapká voda, vodár rozlíši netesnosť bytovej prípojky od poruchy spoločnej rúry. Podľa miesta úniku dohodneme ďalší postup."],
  ],
  "jarovce": [
    ["machine","Zapojenie vstavanej umývačky","Pri umývačke ďalej od drezu preveríme povolenú dĺžku hadíc podľa výrobcu. Prípojky rozmiestnime tak, aby nebránili úplnému zasunutiu spotrebiča."],
    ["water","Príprava rozvodov pre kuchynský ostrov","Ešte pred položením podlahy zameriame budúci drez a trasu odpadu. Rozhodujúca je vzdialenosť od existujúcej rúry a dostupná výška na vytvorenie spádu."],
    ["wc","Oprava závesného WC","Ak voda uniká pri stene len po spláchnutí, preveríme napojenie misy na splachovaciu rúru a odpad. Pri stálom pramienku v mise skontrolujeme nádržku."],
    ["clean","Čistenie kanalizácie pri dome","Keď sa voda vracia cez najnižší odtok v dome, zistíme, ktoré vetvy sa doň zbiehajú. Na výber prístupu pomôže plán kanalizácie, ak ho máte."],
  ],
  "rusovce": [
    ["siphon","Výmena sprchového sifónu","Pri nízkej vaničke overíme priemer odtokového otvoru aj priestor pod vaničkou. Pred výmenou zistíme, či je sifón prístupný cez odnímateľný panel."],
    ["rad","Oprava kúpeľňového radiátora","Ak rebríkový radiátor zostáva studený, hoci ostatné kúria, preveríme prívod a spiatočku. Pri kvapkaní zhora skontrolujeme odvzdušňovací ventil."],
    ["leak","Oprava úniku medzi podlažiami","Ak sa na strope pod sprchou objaví mokrý fľak, rozlíšime únik z prívodu od zatekania pri odtoku. Pomôže fotka miesta v kúpeľni aj na poschodí pod ňou."],
    ["basin","Osadenie umývadla na dosku","Pred vyrezaním otvorov overíme polohu výpustu a výšku batérie nad hranou nádoby. Pod doskou ponecháme prístup k sifónu na čistenie."],
  ],
  "cunovo": [
    ["water","Výmena vonkajšieho prívodu vody","Pri poškodení potrubia k záhradnému kohútiku preveríme, kde sa vetva odpája od domového rozvodu. Pri výmene preberieme aj možnosť vypustenia vody pred zimou."],
    ["clean","Krtkovanie odpadovej rúry","Ak odpad z kuchyne a kúpeľne odteká pomaly, zistíme, kde sa obe vetvy spájajú. Podľa priemeru a materiálu rúry zvolíme spôsob čistenia."],
    ["wc","WC sa po spláchnutí nenaplní","Najprv preveríme, či voda priteká až k nádržke. Ak je prívod v poriadku, skontrolujeme pohyb plaváka a napúšťací mechanizmus."],
    ["tap","Výmena kuchynskej batérie s hadicou","Pri vyťahovacej sprške musí mať hadica pod drezom voľný pohyb. Po osadení preveríme, či sa závažie nezachytáva o sifón alebo triediace nádoby."],
  ],
  "samorin": [
    ["machine","Pripojenie práčky a sušičky na odpad","Ak má aj sušička odvod kondenzátu, preveríme možnosti spoločného napojenia. Zohľadníme výšku odpadu a pokyny výrobcov oboch spotrebičov."],
    ["drain","Čistenie upchatého umývadla","Pri umývadle so zatláčacou zátkou preveríme aj priechodnosť výpustu pod zátkou. Ak je sifón čistý, skontrolujeme odpad v stene."],
    ["wc","Oprava pretekajúcej nádržky WC","Pri nepretržitom prúde vody do misy skontrolujeme, či hladina dosahuje prepad. Podľa toho rozlíšime chybu napúšťania od netesnosti na dne nádržky."],
    ["leak","Oprava vodovodného potrubia v dome","Ak sa vodomer pohybuje aj pri zatvorených kohútikoch, preveríme aj spotrebiče a nádržky WC. Potom podľa dostupných uzáverov zúžime hľadanie na jednotlivé vetvy."],
  ],
  "stupava": [
    ["clean","Krtkovanie opakovane upchatého odpadu","Pri objednávke uveďte, ako rýchlo sa problém po čistení vrátil. Ak sa potrubie upcháva stále na rovnakom mieste, preberieme aj možnosti kontroly jeho stavu."],
    ["water","Výmena rozvodov pri obnove kúpeľne","Pred obkladaním zosúladíme výšku vývodov s vybraným umývadlom a sprchou. Pri zmene dispozície preveríme aj novú trasu odpadového potrubia."],
    ["rad","Oprava spojov na radiátore","Ak po začiatku vykurovania vlhne spoj pri podlahe, skontrolujeme napojenie radiátora na potrubie. Pri objednávke pomôže záber spoja zblízka aj celého telesa."],
    ["tap","Montáž stojankovej batérie","Pri výmene batérie na keramickom umývadle skontrolujeme otvor aj prístup k upevňovacej matici. Dĺžku hadičiek zvolíme podľa polohy ventilov na stene."],
  ],
  "pezinok": [
    ["drain","Upchatý dvojdrez v kuchyni","Ak sa pri vypustení jednej vaničky voda vracia do druhej, preveríme spoločný sifón a odpad za ním. Obe časti po čistení vyskúšame naraz."],
    ["leak","Únik vody pri kuchynskej batérii","Keď voda steká po hadičkách do skrinky, zdroj môže byť aj nad pracovnou doskou. Skontrolujeme tesnenie pri päte batérie aj prívodné spoje."],
    ["wc","Výmena napúšťacieho ventilu WC","Pri výbere ventilu rozhoduje, či voda vstupuje do nádržky zboku alebo zdola. Po montáži nastavíme hladinu a overíme, že sa napúšťanie včas zastaví."],
    ["rad","Výmena starého radiátora","Pri prechode z článkového radiátora na doskový preveríme spôsob uchytenia a polohu rúrok. Vopred vysvetlíme, či si nový rozmer vyžiada úpravu prípojok."],
  ],
};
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
    openGraph: { type: "website", title, description, url, locale: "sk_SK",
      ...(d ? { images: [{ url: company.website + d.image, alt: d.imageAlt }] } : {}) } };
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
      <a className="mt-4 inline-flex items-center gap-2 font-semibold text-primary hover:underline" href={d.slug === "cunovo" ? "/sluzby/vyhladavanie-uniku-vody" : "/"+d.relatedService}>
        {d.serviceHeading} – podrobnosti o službe <ArrowRight size={17}/>
      </a>
    </section>
    <section className="mt-10" aria-labelledby="local-services">
      <h2 id="local-services" className="text-2xl font-bold">S čím vám ešte pomôže inštalatér {d.where}?</h2>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {serviceGuides[d.slug].map(([key, title, detail]) => (
          <div key={key} className="rounded-2xl border bg-card p-5">
            <h3 className="text-lg font-semibold">
              <a className="inline-flex items-center gap-2 text-primary hover:underline" href={guidePath(key, title)}>
                {title} <ArrowRight size={17} className="shrink-0" aria-hidden="true"/>
              </a>
            </h3>
            <p className="mt-2 leading-7">{detail}</p>
          </div>
        ))}
      </div>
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
        <Image fill sizes="(min-width:768px) 540px, 100vw" className="object-cover" style={{objectPosition: d.slug === "lamac" ? "50% 30%" : undefined}} src={d.example} alt={d.exampleAlt}/>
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
          <Link prefetch={false} href="/">Domov</Link><ChevronRight size={14}/>{d?<><a href={root}>Oblasti pôsobenia</a><ChevronRight size={14}/><span>{d.name}</span></>:<span>Oblasti pôsobenia</span>}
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
            <Image priority fetchPriority="high" fill sizes="(min-width:1024px) 490px, 95vw" style={{objectPosition: d ? photoFocus[d.slug] : undefined}} src={d?d.image:"/images/plumber-hero.jpg"} alt={d?d.imageAlt:"Vodoinštalatér Dobrý Vodár"} className="object-cover"/>
          </div>
        </div>
      </div>
    </section>
    {d?<Details d={d}/>:<Directory/>}
  </BlogSiteShell>;
}
