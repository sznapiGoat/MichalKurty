export type ServiceStep = { title: string; text: string };

export type Service = {
  slug: string;
  nav: string;
  /** Short label used on the homepage grid. */
  card: string;
  /** Card copy on the homepage. Deliberately shorter than the page lede. */
  cardText: string;
  h1: string;
  title: string;
  description: string;
  keyword: string;
  lede: string;
  /** Concrete work, no marketing filler. */
  scope: string[];
  body: string[];
  whyHeading: string;
  why: string[];
  steps: ServiceStep[];
  /** Alt text describes the frame itself, verified against the image. */
  photo: { src: string; alt: string };
  note?: string;
};

export const services: Service[] = [
  {
    slug: "vodoinstalace",
    nav: "Vodoinstalace",
    card: "Voda",
    cardText:
      "Nové rozvody vody i opravy toho, co už dosloužilo. Od výměny baterie po kompletní rozvod v novostavbě.",
    h1: "Vodoinstalace Znojmo",
    title: "Vodoinstalace Znojmo | Michal Kurty",
    description:
      "Instalace a opravy vodovodních potrubí ve Znojmě. Nové rozvody, výměna starých trubek, opravy netěsností i svařování. Volejte 608 671 306.",
    keyword: "vodoinstalace Znojmo",
    lede:
      "Dělám rozvody vody od nuly i opravy toho, co už dosloužilo. Ve Znojmě jezdím na běžné výměny baterií stejně jako na kompletní rozvody v novostavbě.",
    scope: [
      "Nové rozvody studené a teplé vody",
      "Výměna starých ocelových trubek za plast nebo měď",
      "Opravy netěsností a prasklých spojů",
      "Připojení praček, myček a boilerů",
      "Přesun a napojení zařizovacích předmětů",
      "Svařování a pájení spojů",
    ],
    body: [
      "Vodoinstalace je práce, kterou nikdo nevidí, dokud nezačne téct. Proto na ní nešetřím časem. Každý nový rozvod ve Znojmě dělám tak, abych se k němu už nemusel vracet: pořádně dimenzované potrubí, čisté spoje, dostupné uzávěry a izolace tam, kde má být.",
      "Nejčastěji mi lidé volají kvůli starým ocelovým rozvodům. V bytových domech ve Znojmě bývají původní, zarostlé vodním kamenem, a rez se pozná už podle tlaku v koupelně. Takové potrubí měním za plast nebo měď podle toho, kudy vede a co na něj bude navazovat. Vždycky vám dopředu řeknu, co která varianta znamená pro cenu i pro životnost.",
      "Druhá polovina zakázek jsou opravy. Prasklý spoj, kapající ventil, promáčená zeď v panelu. U havárie potřebujete hlavně rychlou domluvu, proto mám na telefonu i WhatsApp. Pošlete fotku toho, co se děje, a já vám rovnou napíšu, jestli to zvládnete do mého příjezdu zavřít sami a co budu potřebovat vzít s sebou.",
      "Součástí vodoinstalatérské práce je u mě i svařování. Ne každý spoj se dá udělat lisováním a u ocelových rozvodů, závěsů nebo konstrukcí je svar často jediné čisté řešení. Dělám ho na místě, takže se kvůli jednomu spoji nemusí demontovat půl rozvodu.",
      "Pracuju sám, takže s vámi mluví ten samý člověk, který pak práci odvede. Žádné dispečerské středisko a žádný technik, kterého vidíte poprvé. Domluvíme termín, přijedu, ukážu vám rozsah práce, a teprve pak se bourá.",
      "Než přijedu, hodí se vědět dvě věci. Kde máte hlavní uzávěr vody a jestli je funkční. Ve starších domech ve Znojmě bývá zatuhlý a při havárii se s ním nedá nic dělat, takže se voda musí zavírat až na patě domu. Když si to zjistíte předem, ušetříte si v nejhorší chvíli půl hodiny hledání. Zbytek už je moje starost.",
    ],
    whyHeading: "Proč to dělat se mnou",
    why: [
      "Na místě vám ukážu, co přesně se bude měnit a proč, ještě než začnu.",
      "Materiál volím podle stáří domu a návazností, ne podle toho, co mám zrovna v autě.",
      "Po sobě uklidím. Voda se pouští až po tlakové zkoušce.",
    ],
    steps: [
      {
        title: "Zavoláte nebo napíšete",
        text: "Popíšete, co se děje. U havárie ideálně fotka na WhatsApp, ušetří to jednu cestu.",
      },
      {
        title: "Přijedu se podívat",
        text: "Prohlídka na místě, návrh řešení a odhad ceny. U menších oprav pracuju rovnou.",
      },
      {
        title: "Práce a zkouška",
        text: "Odvedu instalaci, natlakuju rozvod a společně zkontrolujeme, že nic netěsní.",
      },
    ],
    photo: {
      src: "/fotky/sroubeni-potrubi.jpg",
      alt: "Ruce dotahují klíčem šroubení na potrubí vedeném v tepelné izolaci",
    },
  },
  {
    slug: "topeni-a-kotle",
    nav: "Topení a kotle",
    card: "Teplo",
    cardText:
      "Montáž, opravy a údržba topných systémů a kotlů. Plynové i na tuhá paliva, prohlídka před sezonou i výjezd v lednu.",
    h1: "Topení a servis kotlů Znojmo",
    title: "Servis kotlů a topení Znojmo | Michal Kurty",
    description:
      "Montáž, opravy a údržba topných systémů a kotlů ve Znojmě. Plynové kotle i kotle na tuhá paliva. Volejte 608 671 306.",
    keyword: "servis kotlů Znojmo",
    lede:
      "Montuju a opravuju topné systémy a kotle, plynové i na tuhá paliva. Ve Znojmě jezdím jak na plánované údržby před sezonou, tak na kotle, které se zastavily v lednu.",
    scope: [
      "Montáž a výměna kotlů",
      "Plynové kotle",
      "Kotle na tuhá paliva",
      "Opravy a údržba topných systémů",
      "Rozvody topení a otopná tělesa",
      "Odvzdušnění a dopuštění soustavy",
    ],
    body: [
      "Topení má jednu nepříjemnou vlastnost: pokazí se přesně tehdy, kdy ho potřebujete. Většině zásahů, které ve Znojmě dělám, přitom jde předejít jedinou prohlídkou v září. Projdu kotel, zkontroluju tlak v soustavě, expanzní nádobu, oběhové čerpadlo a odvzdušním radiátory. Trvá to jedno dopoledne a ušetří to zimní výjezd.",
      "Když už na výměnu dojde, řeším ji celou. Demontáž starého kotle, napojení na stávající rozvody, uvedení do provozu a předání s vysvětlením, jak novou regulaci opravdu ovládat. U kotlů na tuhá paliva věnuju čas i tomu, jak s kotlem topit, protože způsob přikládání ovlivní spotřebu víc než leckterá investice do techniky.",
      "Pracuju i na samotných rozvodech topení. Přidání radiátoru, přesun otopného tělesa při rekonstrukci, výměna zkorodovaného potrubí nebo dořešení větve, která nikdy pořádně nehřála. Když soustava topí nerovnoměrně, hledám příčinu, ne důvod, proč vám prodat nový kotel.",
      "Na kotel se voláte většinou ve chvíli, kdy je doma zima a nemáte náladu na vysvětlování. Napište mi na WhatsApp značku kotle a fotku displeje s chybovým kódem. Většinou vám z toho poznám, jestli jde o dopuštění vody, o kterou lze poradit po telefonu, nebo jestli musím přijet s konkrétním dílem.",
      "Kromě kotle se vyplatí projít i regulaci a otopná tělesa. Termostatické hlavice po letech přestávají zavírat, radiátor pak topí naplno bez ohledu na to, co říká termostat, a vy zbytečně větráte oknem. Výměna hlavic je levná práce s okamžitě znatelným výsledkem, takže ji dělám rovnou při servisu, když si o ni řeknete.",
      "Zásah do plynového zařízení smí dělat jen ten, kdo na to má oprávnění. Když je závada na plynové části a leží mimo to, co smím dělat já, řeknu vám to rovnou a nebudu si vymýšlet. Většina zásahů na kotli je ale na straně otopné soustavy, čerpadla, tlaku a regulace, a to je přesně moje práce.",
    ],
    whyHeading: "Jak k tomu přistupuju",
    why: [
      "Nejdřív hledám příčinu poruchy, teprve pak řeším výměnu dílu.",
      "Po montáži vám kotel a regulaci vysvětlím tak, abyste s ním uměli topit.",
      "Prohlídku před sezonou nabízím sám, nemusíte si na ni vzpomenout v prosinci.",
    ],
    steps: [
      {
        title: "Popíšete závadu",
        text: "Značka kotle, co ukazuje displej a jak dlouho to trvá. Fotka displeje pomůže nejvíc.",
      },
      {
        title: "Diagnostika na místě",
        text: "Projdu kotel i soustavu a řeknu vám, jestli jde o opravu, nebo už o výměnu.",
      },
      {
        title: "Oprava a předání",
        text: "Uvedu do provozu, zkontroluju tlak a projdeme spolu nastavení regulace.",
      },
    ],
    photo: {
      src: "/fotky/termostaticka-hlavice.jpg",
      alt: "Ruka drží termostatickou hlavici u žebrovaného radiátoru, stupnice ukazuje čtyřku",
    },
    note: "Servis kotle na tuhá paliva nenahrazuje kominickou revizi spalinové cesty.",
  },
  {
    slug: "tepelna-cerpadla",
    nav: "Tepelná čerpadla",
    card: "Čerpadla",
    cardText:
      "Pravidelná údržba a kontrola výkonu po instalaci. Většina čerpadel ve Znojmě servis nikdy neviděla.",
    h1: "Servis tepelných čerpadel Znojmo",
    title: "Servis tepelných čerpadel Znojmo | Michal Kurty",
    description:
      "Servis a pravidelná údržba tepelných čerpadel ve Znojmě. Kontrola výkonu, čištění výparníku, napojení na otopnou soustavu. Volejte 608 671 306.",
    keyword: "servis tepelných čerpadel Znojmo",
    lede:
      "Starám se o tepelná čerpadla po instalaci. Pravidelná údržba, kontrola výkonu a napojení na otopnou soustavu. Ve Znojmě je jich každý rok víc a většina z nich údržbu nikdy neviděla.",
    scope: [
      "Pravidelná roční údržba",
      "Kontrola výkonu a nastavení",
      "Čištění výparníku a kontrola průtoku",
      "Napojení na otopnou soustavu",
      "Kontrola tlaku a expanzní nádoby",
      "Hluk a vibrace venkovní jednotky",
    ],
    body: [
      "Tepelné čerpadlo je jediný zdroj tepla, u kterého si lidé zvyknou, že se o něj nemusí starat. Funguje potichu, nic se do něj nepřikládá, a tak se na něj zapomene. Po třech sezonách pak topí dráž než na začátku a nikdo neví proč. Většinou za to nemůže technika, ale zanesený výparník, nízký průtok v soustavě nebo nastavení, které už neodpovídá tomu, jak dům opravdu žije.",
      "Při roční údržbě ve Znojmě projdu venkovní jednotku, vyčistím výparník, zkontroluju odvod kondenzátu, tlak v otopné soustavě, expanzní nádobu a oběhové čerpadlo. Pak se dívám na data. Jaké teploty čerpadlo drží, jak často spíná a jestli ekvitermní křivka odpovídá vaší otopné soustavě. Právě v nastavení bývá nejrychlejší úspora.",
      "Řeším i to, co k čerpadlu patří na straně topení. Když je čerpadlo napojené na starou soustavu s poddimenzovanými radiátory, musí jet na vyšší teplotu a topí dráž, než by muselo. V takovém případě vám rovnou řeknu, co by se na rozvodech dalo upravit, aby čerpadlo mohlo pracovat tak, jak bylo navrženo.",
      "Hlučná venkovní jednotka je druhá věc, kvůli které mi lidé volají. Někdy stačí dotáhnout uchycení nebo změnit režim v noci, jindy je jednotka postavená na místě, kde se zvuk odráží od zdi souseda. Přijedu se podívat a řeknu vám, co s tím jde udělat.",
      "Když se domlouváme na první návštěvě, připravte si dokumentaci k čerpadlu a datum instalace. Z typového štítku venkovní jednotky poznám, o jaký stroj jde a co jde v servisu udělat, aniž bych musel jezdit dvakrát. Fotka štítku na WhatsApp stačí a ušetří nám oběma jednu cestu.",
      "Jedna věc, kterou si řekněme dopředu. Chladivový okruh smí otevřít jen držitel příslušného oprávnění a rozsah servisu se navíc liší podle výrobce a podle toho, jestli je čerpadlo v záruce. Když bude problém uvnitř okruhu, nebudu do něj zasahovat a řeknu vám to. Všechno ostatní kolem čerpadla, tedy soustava, průtok, tlak i nastavení, spadá do toho, co dělám běžně.",
    ],
    whyHeading: "Co od údržby čekat",
    why: [
      "Vyčištěná jednotka a zkontrolovaná soustava, ne jen razítko do servisní knížky.",
      "Projdeme spolu nastavení, aby čerpadlo netopilo na vyšší teplotu, než potřebujete.",
      "Řeknu vám rovnou, když je problém na straně rozvodů, a ne v čerpadle.",
    ],
    steps: [
      {
        title: "Domluva termínu",
        text: "Ideálně na jaře nebo brzy na podzim, mimo topnou špičku.",
      },
      {
        title: "Údržba a měření",
        text: "Vyčištění jednotky, kontrola soustavy a záznam provozních hodnot.",
      },
      {
        title: "Nastavení a doporučení",
        text: "Doladíme regulaci a řeknu vám, na co si dát pozor do další sezony.",
      },
    ],
    photo: {
      src: "/fotky/technik-venkovni-jednotka.jpg",
      alt: "Technik s baterkou kontroluje venkovní jednotku u fasády rodinného domu",
    },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
